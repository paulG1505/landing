// End-to-end run over a static build: serves a copy of it, starts the chat mock and runs the suites in parallel.
import { execFileSync, spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createStaticServer } from '../serve-out.mjs';
import { home } from './home.mjs';
import { language } from './language.mjs';
import { layout } from './layout.mjs';
import { closeSessions, createReport } from './lib.mjs';
import { routes } from './routes.mjs';

const ROOT = resolve(import.meta.dirname, '../..');
const OUT = resolve(process.env.E2E_OUT ?? join(ROOT, 'frontend/out'));
const SHOTS = resolve(process.argv[2] ?? join(ROOT, '.e2e'));
const BUILD_API_URLS = ['https://api.aiworks.lat', 'http://127.0.0.1:8000'];
const SUITES = [...home, ...language, routes, ...layout];

function quit(message) {
  console.error(message);
  process.exit(2);
}

const freePort = () =>
  new Promise((done) => {
    const probe = createServer().listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => done(port));
    });
  });

/** The copy talks to this run's own mock, whichever API the build was made for. */
function pointAt(directory, api) {
  let replaced = 0;
  for (const name of readdirSync(directory, { recursive: true })) {
    if (!/\.(js|html|txt)$/.test(name)) continue;
    const file = join(directory, name);
    const source = readFileSync(file, 'utf8');
    const target = BUILD_API_URLS.reduce((text, url) => text.replaceAll(url, api), source);
    if (target === source) continue;
    writeFileSync(file, target);
    replaced++;
  }
  return replaced;
}

function startMock(port) {
  const mock = spawn(process.execPath, [join(ROOT, 'scripts/mock-chat-api.mjs'), String(port)]);
  return new Promise((done, fail) => {
    mock.stdout.once('data', () => done(mock));
    mock.once('exit', (code) => fail(new Error(`the chat mock exited with ${code}`)));
  });
}

async function runSuite(suite, context) {
  try {
    return await suite(context);
  } catch (error) {
    const report = createReport(suite.name);
    await report.check('suite ran to the end', () => Promise.reject(error));
    return report;
  }
}

function print({ title, rows }) {
  console.log(`\n\x1b[1m${title}\x1b[0m`);
  for (const { ok, name, detail } of rows) {
    console.log(ok ? `  \x1b[32mPASS\x1b[0m  ${name}` : `  \x1b[31mFAIL\x1b[0m  ${name}\n        ${detail}`);
  }
}

if (!existsSync(join(OUT, 'index.html'))) quit(`${OUT} has no index.html: run 'npm run build' in frontend/ first`);
try {
  execFileSync('agent-browser', ['--version'], { stdio: 'ignore' });
} catch {
  quit('The agent-browser CLI is required: npm install -g agent-browser && agent-browser install');
}

const started = Date.now();
mkdirSync(SHOTS, { recursive: true });
const copy = mkdtempSync(join(tmpdir(), 'e2e-landing-'));
cpSync(OUT, copy, { recursive: true });
const port = await freePort();
if (!pointAt(copy, `http://127.0.0.1:${port}`)) quit('The build names no known chat API: refusing to send test messages');
const mock = await startMock(port);
const server = createStaticServer(copy);
await new Promise((done) => server.listen(0, '127.0.0.1', done));

async function cleanUp() {
  await closeSessions();
  mock.kill();
  server.close();
  server.closeAllConnections();
  rmSync(copy, { recursive: true, force: true });
}
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => cleanUp().then(() => process.exit(130)));

const context = { base: `http://127.0.0.1:${server.address().port}`, shots: SHOTS };
let reports = [];
try {
  reports = await Promise.all(
    SUITES.map(async (suite) => {
      const report = await runSuite(suite, context);
      print(report);
      return report;
    }),
  );
} finally {
  await cleanUp();
}

const rows = reports.flatMap((report) => report.rows);
const failed = rows.filter((row) => !row.ok);
console.log(
  `\n\x1b[1mResult: ${rows.length - failed.length} pass, ${failed.length} fail\x1b[0m` +
    ` in ${Math.round((Date.now() - started) / 1000)} s. Screenshots: ${SHOTS}`,
);
process.exitCode = failed.length || rows.length === 0 ? 1 : 0;
