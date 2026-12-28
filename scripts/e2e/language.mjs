// The visitor's browser picks the language, the switch wins and is remembered; and the chat launcher.
import { createReport, createSession, expect, expectEqual } from './lib.mjs';

const EN = { lang: 'en', headline: 'We build products with AI.', title: 'AIworks | We build products with AI', pressed: 'EN' };
const ES = { lang: 'es', headline: 'Creamos productos con IA.', title: 'AIworks | Creamos productos con IA', pressed: 'ES' };

const state = () => ({
  lang: document.documentElement.lang,
  headline: window.__e2e.text(document.querySelector('h1')),
  title: document.title,
  pressed: document.querySelector('.language [aria-pressed="true"]').textContent,
});
const settled = (page, wanted) => page.waitFor((title) => document.title === title && getComputedStyle(document.body).opacity === '1', wanted.title);

function browserIn(locale, first, second) {
  return async function language(context) {
    const report = createReport(`Language: browser in ${locale} (1440x900)`);
    const page = createSession(`language-${locale}`, { ...context, locale });
    await page.start();
    await page.open('/');
    await report.check(`REQ-7 the browser really asks for ${locale}`, async () => {
      expectEqual(await page.eval(() => navigator.language), locale, 'navigator.language');
    });
    await report.check(`REQ-7 the page opens in "${first.lang}" and stores nothing`, async () => {
      await settled(page, first);
      expectEqual(await page.eval(state), first, 'page');
      expectEqual(await page.eval(() => localStorage.length), 0, 'stored keys');
    });
    await report.check('REQ-7 nothing shows while the language is pending', async () => {
      const seen = await page.eval(() => {
        const root = document.documentElement;
        root.dataset.localePending = '';
        const count = [...document.querySelectorAll('body *')].filter(window.__e2e.shown).length;
        delete root.dataset.localePending;
        return count;
      });
      expectEqual(seen, 0, 'visible pieces');
    });
    await report.check(`REQ-8 the switch moves everything to "${second.lang}"`, async () => {
      await page.cli('click', `.language button[lang="${second.lang}"]`);
      await settled(page, second);
      expectEqual(await page.eval(state), second, 'page');
    });
    await report.check('REQ-8 the choice survives a reload and reaches the inner pages', async () => {
      await page.reopen('/');
      await settled(page, second);
      expectEqual(await page.eval(state), second, 'after reloading');
      await page.reopen('/preguntas');
      const wanted = second.lang === 'es' ? 'Preguntas frecuentes | AIworks' : 'Frequently asked questions | AIworks';
      expect(await page.waitFor((title) => document.title === title, wanted), `title is "${await page.eval(() => document.title)}"`);
    });
    await report.check('no console errors', async () => expectEqual(await page.problems(), [], 'errors'));
    return report;
  };
}

async function phone(context) {
  const report = createReport('Language: on a phone (390x844, es-EC)');
  const page = createSession('language-phone', { ...context, locale: 'es-EC', width: 390, height: 844 });
  await page.start();
  await page.open('/');
  await settled(page, ES);
  await report.check('REQ-8 the header keeps only the logo and the sign in', async () => {
    const shown = await page.eval(() => [...document.querySelectorAll('.site-header :is(a, button)')].filter(window.__e2e.shown).map(window.__e2e.text));
    expectEqual(shown, ['AIworks', 'Ingresar'], 'header');
  });
  await report.check('REQ-8 the footer offers the other language, and back', async () => {
    for (const [wanted, next] of [[EN, 'Español'], [ES, 'English']]) {
      await page.eval(() => window.__e2e.to(document.documentElement.scrollHeight));
      await page.cli('click', '.other-language');
      expect(await settled(page, wanted), `it did not change to ${wanted.lang}`);
      expectEqual(await page.eval(() => window.__e2e.text(document.querySelector('.other-language'))), next, 'link');
    }
    await page.screenshot('phone-footer');
  });
  return report;
}

const launcherShown = () => {
  const button = document.querySelector('button[aria-haspopup="dialog"]');
  return button !== null && getComputedStyle(button).visibility === 'visible';
};

/** Footer links under the launcher once the page is scrolled to the end. */
const footerCovered = async () => {
  await window.__e2e.to(document.documentElement.scrollHeight);
  const a = document.querySelector('.chat-launcher').getBoundingClientRect();
  return [...document.querySelectorAll('.site-footer :is(a, button, span)')].filter(window.__e2e.shown).filter((item) => {
    const b = item.getBoundingClientRect();
    return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  }).map(window.__e2e.text);
};

/** What the visitor sees of the products: pieces that are shown and inside the window. */
const behindChat = () => ({
  scroll: Math.round(scrollY),
  pieces: [...document.querySelectorAll('.products :is(h1, h2, .shape)')].filter((piece) => {
    const { top, bottom } = piece.getBoundingClientRect();
    return window.__e2e.shown(piece) && top >= 0 && bottom <= innerHeight;
  }).length,
});

async function chatOverProducts(context) {
  const report = createReport('Chat over the products (1440x900)');
  const page = createSession('chat-over', context);
  await page.start();
  await page.open('/');
  await page.ready();
  for (const step of [0, 1, 2, 3, 4]) {
    await report.check(`REQ-9 opening and closing the chat leaves product ${step} as it was`, async () => {
      await page.eval((i) => window.__e2e.step(i), step);
      const before = await page.eval(behindChat);
      expect(before.pieces >= 2, `only ${before.pieces} pieces before opening`);
      await page.cli('click', '.chat-launcher');
      await page.waitFor(() => document.querySelector('.chat-panel:not([hidden])')?.contains(document.activeElement));
      await page.eval(() => window.__e2e.sleep(900));
      expectEqual(await page.eval(behindChat), before, 'open');
      if (step < 2) await page.screenshot(`chat-over-${step}`);
      await page.cli('press', 'Escape');
      await page.eval(() => window.__e2e.sleep(900));
      expectEqual(await page.eval(behindChat), before, 'closed');
    });
  }
  await report.check('REQ-9 the page still scrolls behind the open chat', async () => {
    await page.eval(() => window.__e2e.step(0));
    await page.cli('click', '.chat-launcher');
    await page.cli('mouse', 'move', '300', '400');
    await page.cli('mouse', 'wheel', '1200');
    expect(await page.waitFor(() => scrollY > 600), 'it did not move');
  });
  return report;
}

async function launcherPhone(context) {
  const report = createReport('Chat launcher on a phone (390x700, es-EC)');
  const page = createSession('launcher-phone', { ...context, locale: 'es-EC', width: 390, height: 700 });
  await page.start();
  await page.open('/');
  await page.ready();
  await report.check('REQ-9 on a phone it stays out of the products', async () => {
    for (const step of [0, 4]) {
      await page.eval((i) => window.__e2e.step(i), step);
      expectEqual(await page.eval(launcherShown), false, `shown on ${step}`);
    }
  });
  await report.check('REQ-9 on a phone it stays from the products to the end', async () => {
    for (const id of ['como', 'precios', 'contacto']) {
      await page.eval((target) => window.__e2e.to(window.__e2e.top(`#${target}`)), id);
      expect(await page.waitFor(launcherShown), `hidden on #${id}`);
    }
    expectEqual(await page.eval(footerCovered), [], 'covered in the footer');
    expectEqual(await page.eval(launcherShown), true, 'shown on the footer');
    await page.screenshot('phone-launcher-end');
  });
  await report.check('REQ-9 on a phone the chat holds the page still and gives it back in place', async () => {
    await page.eval(() => window.__e2e.to(window.__e2e.top('#precios')));
    const before = await page.eval(() => Math.round(scrollY));
    await page.cli('click', '.chat-launcher');
    await page.waitFor(() => document.querySelector('.chat-panel:not([hidden])') !== null);
    expectEqual(await page.eval(() => getComputedStyle(document.documentElement).overflowY), 'hidden', 'page overflow');
    await page.cli('press', 'Escape');
    await page.eval(() => window.__e2e.sleep(300));
    expectEqual(await page.eval(() => [Math.round(scrollY), getComputedStyle(document.documentElement).overflowY !== 'hidden']), [before, true], 'place');
  });
  return report;
}

async function launcher(context) {
  const report = createReport('Chat launcher (1440x900)');
  const page = createSession('launcher', context);
  await page.start();
  await page.open('/');
  await page.ready();
  await report.check('REQ-9 on a computer it is there from the first screen to the last', async () => {
    expect(await page.waitFor(launcherShown), 'hidden on the first screen');
    await page.eval(() => window.__e2e.step(3));
    expectEqual(await page.eval(launcherShown), true, 'shown on the products');
    for (const width of [1440, 1024]) {
      await page.cli('set', 'viewport', String(width), '900');
      expectEqual(await page.eval(footerCovered), [], `covered in the footer at ${width}px`);
      expectEqual(await page.eval(launcherShown), true, 'shown on the footer');
    }
    await page.cli('set', 'viewport', '1440', '900');
  });
  await report.check('REQ-9 a question gets the mock reply', async () => {
    await page.cli('click', 'button[aria-haspopup="dialog"]');
    await page.waitFor(() => document.querySelector('[role="dialog"]')?.contains(document.activeElement));
    await page.cli('fill', '.chat-field', 'What are your opening hours?');
    await page.cli('press', 'Enter');
    expect(await page.waitFor(() => document.querySelector('.chat-log').textContent.includes('I am the AIworks assistant')), 'no reply within 10 s');
    await page.screenshot('chat-panel');
  });
  await report.check('Escape closes the panel and returns the focus', async () => {
    await page.cli('press', 'Escape');
    const returned = await page.waitFor(
      () => document.querySelector('[role="dialog"]').hidden && document.activeElement?.matches('button[aria-haspopup="dialog"]'),
    );
    expect(returned, 'the panel stayed open or the focus was lost');
  });
  await report.check('no console errors using the chat', async () => expectEqual(await page.problems(), [], 'errors'));
  return report;
}

export const language = [browserIn('es-EC', ES, EN), browserIn('en-US', EN, ES), browserIn('fr-FR', EN, ES), phone, launcher, launcherPhone, chatOverProducts];
