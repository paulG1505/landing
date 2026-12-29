// No horizontal overflow and no text or control cut off, from 320px up, on every page.
import { createReport, createSession, expect, pause } from './lib.mjs';

const WIDTHS = [320, 360, 390, 414, 768, 1024, 1440];
const STILL = [['/', '/demo', '/demo#sector-salud'], ['/como-trabajamos', '/preguntas'], ['/privacidad', '/no-existe']];

function measure() {
  const width = document.documentElement.clientWidth;
  const cut = new Set();
  const inScroller = (element) => {
    for (let node = element.parentElement; node && node !== document.body; node = node.parentElement) {
      if (/auto|scroll/.test(getComputedStyle(node).overflowX)) return true;
    }
    return false;
  };
  const inspect = (element, boxes) => {
    if (!element.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return;
    if (element.closest('.sr-only, script, style') || element.getBoundingClientRect().width <= 1) return;
    const box = [...boxes].find((b) => b.width > 1 && (b.right > width + 1 || b.left < -1));
    if (box && !inScroller(element)) {
      const label = element.textContent.trim().slice(0, 30);
      cut.add(`${element.tagName.toLowerCase()} "${label}" ${Math.round(box.left)}..${Math.round(box.right)}`);
    }
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent.trim()) continue;
    range.selectNodeContents(node);
    inspect(node.parentElement, range.getClientRects());
  }
  for (const control of document.querySelectorAll('a, button, input, textarea, select')) {
    inspect(control, [control.getBoundingClientRect()]);
  }
  const problems = [...cut].slice(0, 3);
  if (document.documentElement.scrollWidth > width) problems.unshift(`scrollWidth ${document.documentElement.scrollWidth}`);
  return problems.join('; ');
}

/** Scrolls through the pinned home and measures at each stop. */
async function sweepHome(source) {
  const measureHere = new Function(`return (${source})()`);
  const helpers = window.__e2e;
  const stops = [0, 1, 2, 3, 4].map((i) => [`product ${i}`, () => helpers.step(i)]);
  const sections = ['#como', '#tecnologia', '#precios', '#contacto'].map((id) => [id, () => helpers.to(helpers.top(id))]);
  const bad = new Map();
  for (const [name, go] of [...stops, ...sections]) {
    await go();
    const problem = measureHere();
    if (problem && !bad.has(problem)) bad.set(problem, name);
  }
  return [...bad].map(([problem, name]) => `${name}: ${problem}`).join(' | ');
}

async function atEveryWidth(report, page, label, run) {
  for (const width of WIDTHS) {
    await report.check(`no overflow at ${width}px: ${label}`, async () => {
      await page.cli('set', 'viewport', String(width), width < 768 ? '740' : '900');
      await pause(250);
      const problem = await run(width);
      expect(!problem, problem);
    });
  }
}

async function pinnedHome(context) {
  const report = createReport('Layout: home, scrolled through');
  const page = createSession('layout-home', { ...context, width: 320, height: 740 });
  await page.start();
  await page.open('/');
  await page.ready();
  await atEveryWidth(report, page, 'home, scrolled through', async (width) => {
    return await page.eval(sweepHome, measure.toString());
  });
  return report;
}

const still = (paths, index) => async function stillPages(context) {
  const report = createReport(`Layout, without motion: ${paths.join(', ')}`);
  const page = createSession(`layout-still-${index}`, { ...context, reducedMotion: true, width: 320, height: 740 });
  await page.start();
  for (const path of paths) {
    await page.reopen(path);
    await pause(500);
    await atEveryWidth(report, page, path === '/' ? 'home, stacked' : path, async () => {
      return page.eval(measure);
    });
  }
  return report;
};

export const layout = [pinnedHome, ...STILL.map(still)];
