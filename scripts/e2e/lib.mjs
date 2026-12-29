// Thin wrapper over the agent-browser CLI plus the check collector the suites report into.
import { execFile } from 'node:child_process';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const COMMAND_TIMEOUT_MS = 45_000;
const WAIT_MS = 10_000;
const sessions = new Set();

function run(args, input) {
  return new Promise((resolve, reject) => {
    const options = { timeout: COMMAND_TIMEOUT_MS, maxBuffer: 32 * 1024 * 1024 };
    const child = execFile('agent-browser', [...args, '--json'], options, (error, stdout, stderr) => {
      const line = stdout.split('\n').findLast((text) => text.startsWith('{'));
      if (!line) return reject(new Error((stderr || error?.message || `no reply to ${args.join(' ')}`).trim()));
      const reply = JSON.parse(line);
      if (reply.success) resolve(reply.data);
      else reject(new Error(String(reply.error).split('\n')[0]));
    });
    child.stdin.end(input);
  });
}

// Runs inside the page. Nothing here may schedule work at install time: one session has JavaScript off.
function installHelpers() {
  const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
  const frames = async (count = 2) => {
    for (let i = 0; i < count; i++) await new Promise((done) => requestAnimationFrame(done));
  };
  const helpers = {
    sleep,
    frames,
    top: (selector) => document.querySelector(selector).getBoundingClientRect().top + scrollY,
    async settle() {
      const start = performance.now();
      let seen = '';
      let since = start;
      while (performance.now() - start < 6000) {
        const now = String(scrollY);
        if (now !== seen) {
          seen = now;
          since = performance.now();
        } else if (performance.now() - since > 350) return true;
        await sleep(50);
      }
      return false;
    },
    async to(y) {
      scrollTo({ top: y, behavior: 'instant' });
      await frames();
      await helpers.settle();
    },
    shown(element) {
      if (!element) return false;
      let alpha = 1;
      for (let node = element; node; node = node.parentElement) alpha *= Number(getComputedStyle(node).opacity);
      const box = element.getBoundingClientRect();
      return getComputedStyle(element).visibility === 'visible' && alpha > 0.9 && box.width > 0 && box.height > 0;
    },
    text: (element) => element?.textContent.replace(/\s+/g, ' ').trim() ?? '',
    /** Scrolls to where a product step stops and waits for its shapes to rest. */
    async step(index) {
      const track = document.querySelector('.products');
      await helpers.to(Math.round((index / 4.6) * (track.offsetHeight - innerHeight)));
      await sleep(1700);
    },
  };
  window.__e2e = helpers;
}

export function createSession(name, { base, shots, launchArgs, reducedMotion, locale = 'en-US', width = 1440, height = 900 }) {
  const args = [`--lang=${locale}`, `--accept-lang=${locale}`, launchArgs].filter(Boolean).join(',');
  const id = ['--session', `e2e-landing-${name}`, '--args', args];
  const cli = (...command) => run([...id, ...command]);
  const script = async (source) => (await run([...id, 'eval', '--stdin'], source)).result;
  const evaluate = (fn, ...params) => script(`(${fn})(...${JSON.stringify(params)})`);
  sessions.add(name);

  return {
    cli,
    eval: evaluate,
    async start() {
      await cli('set', 'viewport', String(width), String(height));
      if (reducedMotion) await cli('set', 'media', 'light', 'reduced-motion');
      // Belt and braces: the build under test was rewritten to the mock, and production stays unreachable.
      await cli('network', 'route', 'https://api.aiworks.lat/**', '--abort');
      await cli('network', 'route', 'https://wa.me/**', '--body', '<title>whatsapp stub</title>');
      await cli('network', 'route', 'https://portal.aiworks.lat/**', '--body', '<title>portal stub</title>');
    },
    async open(path = '/') {
      await cli('open', `${base}${path}`);
      await evaluate(installHelpers);
    },
    /** A real load even when only the hash differs from the current address. */
    async reopen(path = '/') {
      await cli('open', 'about:blank');
      await this.open(path);
    },
    /** Polls `fn` in the page until it returns something truthy; null on timeout. */
    waitFor(fn, ...params) {
      return script(
        `(async()=>{const end=performance.now()+${WAIT_MS};while(performance.now()<end){` +
          `const value=(${fn})(...${JSON.stringify(params)});if(value)return value;` +
          `await new Promise((done)=>setTimeout(done,80))}return null})()`,
      );
    },
    async ready() {
      expect(await this.waitFor(() => document.documentElement.dataset.steps === ''), 'the page never came alive');
    },
    /** Page errors and console.error lines since the previous call. */
    async problems() {
      const { errors } = await cli('errors');
      const { messages } = await cli('console');
      await cli('errors', '--clear');
      await cli('console', '--clear');
      return [
        ...errors.map((error) => error.text.split('\n')[0]),
        ...messages.filter((message) => message.type === 'error').map((message) => message.text),
      ];
    },
    screenshot: (file, ...flags) => cli('screenshot', ...flags, join(shots, `${file}.png`)),
  };
}

export async function closeSessions() {
  const open = [...sessions];
  sessions.clear();
  await Promise.all(open.map((name) => run(['--session', `e2e-landing-${name}`, 'close']).catch(() => {})));
}

export const pause = (ms) => new Promise((done) => setTimeout(done, ms));

export function expect(condition, detail) {
  if (!condition) throw new Error(detail);
}

export function expectEqual(actual, wanted, what) {
  expect(isDeepStrictEqual(actual, wanted), `${what}: got ${JSON.stringify(actual)}, wanted ${JSON.stringify(wanted)}`);
}

export function createReport(title) {
  const rows = [];
  return {
    title,
    rows,
    async check(name, body) {
      try {
        await body();
        rows.push({ ok: true, name });
      } catch (error) {
        rows.push({ ok: false, name, detail: error.message });
      }
    },
  };
}
