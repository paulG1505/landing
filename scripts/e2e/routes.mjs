// Published contracts (REQ-10): old anchors, redirects, portal links and every inner page.
import { createReport, createSession, expect, expectEqual, pause } from './lib.mjs';

const PORTAL = 'https://portal.aiworks.lat';
const INNER_PAGES = ['/como-trabajamos', '/preguntas', '/privacidad'];

export async function routes(context) {
  const report = createReport('Routes, anchors and redirects (1440x900)');
  const page = createSession('routes', context);
  await page.start();

  for (const [old, section] of [['procesos', 'servicios'], ['ejemplos', 'servicios']]) {
    await report.check(`REQ-10 /#${old} lands on #${section}`, async () => {
      await page.reopen(`/#${old}`);
      const landed = await page.waitFor((id) => {
        return location.hash === `#${id}` && window.__e2e.shown(document.querySelector(`#${id} h2`));
      }, section);
      expect(landed, `hash ${await page.eval(() => location.hash)}, or the product is hidden`);
    });
  }
  for (const [old, path] of [['proceso', '/como-trabajamos'], ['preguntas', '/preguntas'], ['demo', '/demo'], ['porque', '/demo']]) {
    await report.check(`REQ-10 /#${old} goes to ${path}`, async () => {
      await page.reopen(`/#${old}`);
      expect(await page.waitFor((wanted) => location.pathname === wanted, path), 'the address did not change');
    });
  }

  await report.check('REQ-10 the home header and footer link to the portal', async () => {
    await page.reopen('/');
    const links = await page.eval(
      (url) => ['header', 'footer'].map((region) => window.__e2e.shown(document.querySelector(`${region} a[href="${url}"]`))),
      PORTAL,
    );
    expectEqual(links, [true, true], 'visible portal link in header and footer');
  });

  for (const [path, message] of [['/wa', 'Hola'], ['/wa/ig', 'Instagram']]) {
    await report.check(`REQ-10 ${path} opens WhatsApp with its message`, async () => {
      await page.open(path);
      const href = await page.waitFor(() => (location.host === 'wa.me' ? location.href : ''));
      expect(href, 'no redirect to wa.me');
      const url = new URL(href);
      expectEqual(url.pathname, '/593963261688', 'number');
      expect(url.searchParams.get('text')?.includes(message), `message is "${url.searchParams.get('text')}"`);
    });
  }
  await report.check('REQ-10 /consola goes to the portal', async () => {
    await page.open('/consola');
    expect(await page.waitFor((url) => location.origin === url, PORTAL), 'no redirect to the portal');
  });

  await report.check('REQ-10 /demo shows the gallery of sector demos', async () => {
    await page.problems();
    await page.reopen('/demo');
    const slugs = await page.waitFor(() => {
      const links = [...document.querySelectorAll('main a[href^="#sector-"]')];
      return links.length >= 4 && links.map((link) => link.getAttribute('href')).sort();
    });
    expectEqual(slugs, ['#sector-comercio', '#sector-finanzas', '#sector-logistica', '#sector-salud'], 'demos');
    await page.screenshot('demo-gallery');
  });
  await report.check('REQ-10 /demo#sector-salud loads that business', async () => {
    await page.reopen('/demo#sector-salud');
    expect(await page.waitFor(() => document.body.innerText.includes('Clínica Santa Aurelia')), 'business name not shown');
    await page.screenshot('demo-sector-salud');
    expectEqual(await page.problems(), [], 'errors on the demo pages');
  });

  await report.check('a demo opened from the scrolled gallery starts at the top', async () => {
    await page.cli('set', 'viewport', '390', '600');
    await page.reopen('/demo');
    await page.waitFor(() => document.querySelector('main a[href="#sector-logistica"]') !== null);
    await page.eval(() => window.__e2e.to(document.documentElement.scrollHeight));
    await page.eval(() => document.querySelector('main a[href="#sector-logistica"]').click());
    expect(await page.waitFor(() => document.body.innerText.includes('Envíos Ruta Cóndor') && !document.querySelector('main a[href="#sector-salud"]')), 'the demo did not open');
    expectEqual(await page.eval(() => Math.round(scrollY)), 0, 'scroll');
    await page.cli('set', 'viewport', '1440', '900');
  });

  await report.check('a demo conversation gets the mock reply', async () => {
    await page.reopen('/demo#sector-salud');
    await page.waitFor(() => document.querySelector('.chat-field') !== null);
    await page.cli('fill', '.chat-field', 'Are you open on Saturday?');
    await page.cli('press', 'Enter');
    expect(await page.waitFor(() => document.querySelector('.chat-log').textContent.includes('We are open Monday to Saturday')), 'no reply within 10 s');
  });

  await report.check('a failed reply offers a retry that sends again, once', async () => {
    const sent = () => performance.getEntriesByType('resource').filter(({ name }) => /\/chat\/[^/]+$/.test(name)).length;
    await page.cli('fill', '.chat-field', 'falla');
    await page.cli('press', 'Enter');
    expect(await page.waitFor(() => document.querySelector('.chat-retry') !== null), 'no retry button');
    // The browser lists a request a moment after its reply.
    await pause(500);
    const calls = await page.eval(sent);
    const questions = await page.eval(() => document.querySelectorAll('.bubble-customer').length);
    await page.cli('click', '.chat-retry');
    await pause(1500);
    expectEqual(await page.eval(sent), calls + 1, 'requests');
    const after = await page.eval(() => [document.querySelectorAll('.bubble-customer').length, document.querySelectorAll('.chat-retry').length]);
    expectEqual(after, [questions, 1], 'questions and retry buttons');
  });
  await report.check('the message limit closes the conversation', async () => {
    await page.cli('fill', '.chat-field', 'limite');
    await page.cli('press', 'Enter');
    expect(await page.waitFor(() => document.querySelector('.chat-field').disabled), 'the field is still open');
    // The mock answers 500 and 429 on purpose.
    expectEqual((await page.problems()).filter((line) => !/status of (500|429)/.test(line)), [], 'errors');
  });

  for (const path of INNER_PAGES) {
    await report.check(`REQ-10 ${path} renders with a heading, the portal link and no errors`, async () => {
      await page.problems();
      await page.reopen(path);
      const state = await page.waitFor(
        (url) =>
          document.readyState === 'complete' && {
            headings: document.querySelectorAll('h1').length,
            portal: document.querySelector(`footer a[href="${url}"]`) !== null,
          },
        PORTAL,
      );
      expectEqual(state, { headings: 1, portal: true }, 'h1 count and portal link');
      await page.screenshot(`page${path.replace('/', '-')}`);
      expectEqual(await page.problems(), [], 'errors');
    });
  }

  await report.check('REQ-10 an unknown address answers 404 with a way home', async () => {
    expectEqual((await fetch(`${context.base}/no-existe`)).status, 404, 'status');
    await page.reopen('/no-existe');
    const state = await page.eval(() => ({
      heading: window.__e2e.text(document.querySelector('h1')),
      home: document.querySelector('a[href="/"]') !== null,
    }));
    expectEqual(state, { heading: 'This page does not exist', home: true }, '404 page');
    await page.screenshot('page-404');
  });
  return report;
}
