// The home: products that change with the scroll, links between them, the idea form and the stacked version.
import { createReport, createSession, expect, expectEqual, pause } from './lib.mjs';

const STEPS = ['inicio', 'productos', 'servicios', 'facturas', 'idea'];

const readStep = () => {
  const { shown } = window.__e2e;
  const pin = document.querySelector('.products-pin');
  return {
    step: Number(pin.dataset.step),
    titles: [...pin.querySelectorAll('h1, h2')].filter(shown).length,
    shapes: [...pin.querySelectorAll('.shape')].filter(shown).length,
    bodies: [...pin.querySelectorAll('.shape-body')].filter(shown).length,
  };
};
const readNotes = () => [...document.querySelectorAll('.product-note')].filter(window.__e2e.shown).map(window.__e2e.text);
const NOTES = [[], ['Sample conversation'], ['Example of what we can build for you'], ['Example of what we can build for you'], []];
const isPinned = () => document.documentElement.classList.contains('pinned');

/** Copy over shape, or content that does not fit its shape. */
const readCollisions = () => {
  const { shown } = window.__e2e;
  const problems = [];
  const shapes = [...document.querySelectorAll('.shape')].filter(shown);
  const lines = [...document.querySelectorAll('.product-copy :is(h1, h2, p, a), .product-note')].filter(shown);
  for (const line of lines) {
    const a = line.getBoundingClientRect();
    if (a.bottom > innerHeight || a.top < 60) problems.push(`"${line.textContent.slice(0, 20)}" leaves the screen`);
    for (const shape of shapes) {
      const b = shape.getBoundingClientRect();
      if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) {
        problems.push(`"${line.textContent.slice(0, 20)}" over ${shape.className}`);
      }
    }
  }
  const launcher = document.querySelector('.chat-launcher');
  if (shown(launcher)) {
    const a = launcher.getBoundingClientRect();
    for (const piece of [...shapes, ...lines]) {
      const b = piece.getBoundingClientRect();
      if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) {
        problems.push(`the chat button over ${piece.className || piece.tagName}`);
      }
    }
  }
  for (const shape of shapes) {
    const box = shape.getBoundingClientRect();
    const inner = document.querySelector('.products-pin').dataset.step === '0' ? '.shape-name' : '.shape-body :is(li, td, th, dt, dd, p, input, button)';
    const range = document.createRange();
    for (const item of [...shape.querySelectorAll(inner)].filter(shown)) {
      range.selectNodeContents(item);
      for (const text of range.getClientRects()) {
        if (text.width > 1 && (text.top < box.top - 1 || text.bottom > box.bottom + 1 || text.left < box.left - 1 || text.right > box.right + 1)) {
          problems.push(`"${item.textContent.slice(0, 20)}" does not fit ${shape.className}`);
          break;
        }
      }
    }
  }
  return [...new Set(problems)].slice(0, 4);
};

async function products(context) {
  const report = createReport('Home: products and links (1440x900)');
  const page = createSession('home', context);
  await page.start();
  await page.open('/');
  await report.check('the page comes alive', () => page.ready());

  await report.check('REQ-1 the first screen names the company and shows the four shapes', async () => {
    await pause(1600);
    expectEqual(await page.eval(readStep), { step: 0, titles: 1, shapes: 4, bodies: 0 }, 'first screen');
    expectEqual(await page.eval(() => window.__e2e.text(document.querySelector('h1'))), 'We build products with AI.', 'headline');
    await page.screenshot('home-0');
  });
  for (const index of [1, 2, 3, 4, 2, 0]) {
    await report.check(`REQ-2 the scroll shows only product ${index} (${STEPS[index]})`, async () => {
      await page.eval((i) => window.__e2e.step(i), index);
      const wanted = index === 0 ? { step: 0, titles: 1, shapes: 4, bodies: 0 } : { step: index, titles: 1, shapes: 1, bodies: 1 };
      expectEqual(await page.eval(readStep), wanted, 'visible');
      expectEqual(await page.eval(readNotes), NOTES[index], 'REQ-5 label');
      if (index) await page.screenshot(`home-${index}`);
    });
  }

  const clickCentre = async (selector) => {
    const point = await page.eval((target) => {
      const box = document.querySelector(target).getBoundingClientRect();
      return [Math.round(box.x + box.width / 2), Math.round(box.y + box.height / 3)];
    }, selector);
    await page.cli('mouse', 'move', ...point.map(String));
    await page.cli('mouse', 'down');
    await page.cli('mouse', 'up');
  };
  for (const index of [1, 2, 3, 4]) {
    await report.check(`REQ-3 a real click on block ${index} opens ${STEPS[index]}`, async () => {
      await page.eval(() => window.__e2e.step(0));
      await clickCentre(`.shape-name[href="#${STEPS[index]}"]`);
      const landed = await page.waitFor(
        (id, step) =>
          location.hash === `#${id}` &&
          document.querySelector('.products-pin').dataset.step === String(step) &&
          document.activeElement?.closest('.product')?.id === id,
        STEPS[index],
        index,
      );
      expect(landed, `step ${await page.eval(() => document.querySelector('.products-pin').dataset.step)}, hash ${await page.eval(() => location.hash)}`);
    });
  }
  await report.check('REQ-3 the same link works twice', async () => {
    await page.eval(() => window.__e2e.step(0));
    await clickCentre('.shape-name[href="#idea"]');
    expect(await page.waitFor(() => document.querySelector('.products-pin').dataset.step === '4'), 'it stayed on the first screen');
  });
  await report.check('REQ-3 the header and the main button lead to their product', async () => {
    for (const [selector, step] of [['.site-nav a[href="#productos"]', '1'], ['.product-hero .key', '4']]) {
      await page.eval(() => window.__e2e.step(0));
      await page.cli('click', selector);
      expect(await page.waitFor((wanted) => document.querySelector('.products-pin').dataset.step === wanted, step), `${selector} did not get to ${step}`);
    }
  });
  await report.check('no console errors', async () => expectEqual(await page.problems(), [], 'errors'));
  return report;
}

async function navigation(context) {
  const report = createReport('Home: keyboard, tabs and reload (1440x900)');
  const page = createSession('home-nav', context);
  await page.start();
  await page.open('/');
  await page.ready();
  await report.check('REQ-3 a click that opens another tab leaves the page alone', async () => {
    await page.eval(() => window.__e2e.step(0));
    const taken = await page.eval(() => {
      let prevented = null;
      window.addEventListener('click', (event) => {
        prevented = event.defaultPrevented;
        event.preventDefault();
      }, { once: true });
      document.querySelector('.shape-name[href="#idea"]').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true }));
      return prevented;
    });
    expectEqual(taken, false, 'default prevented');
  });
  await report.check('REQ-3 the keyboard goes through every product in order', async () => {
    await page.eval(async () => {
      await window.__e2e.step(0);
      document.querySelector('.product-hero .text-link').focus({ preventScroll: true });
    });
    const seen = [];
    for (let i = 0; i < 6; i++) {
      await page.cli('press', 'Tab');
      await pause(1200);
      seen.push(await page.eval(() => {
        const { activeElement } = document;
        const step = document.querySelector('.products-pin').dataset.step;
        return `${step} ${activeElement.getAttribute('href') ?? activeElement.name ?? ''} ${window.__e2e.shown(activeElement)}`;
      }));
    }
    expectEqual(seen, ['1 /demo true', '1 #precios true', '2 #idea true', '3 #idea true', '4 text true', '4  true'], 'focus');
  });
  await report.check('REQ-3 a screen reader finds the five headings', async () => {
    await page.eval(() => window.__e2e.step(0));
    const hidden = await page.eval(() =>
      [...document.querySelectorAll('.products :is(h1, h2)')].filter((title) => !title.checkVisibility({ visibilityProperty: true })).length);
    expectEqual(hidden, 0, 'headings out of the accessibility tree');
  });
  await report.check('coming back to the tab keeps the place, whatever had the focus', async () => {
    const moved = await page.eval(async () => {
      const title = document.querySelector('#productos h2');
      await window.__e2e.step(1);
      title.focus({ preventScroll: true });
      await window.__e2e.to(window.__e2e.top('#precios'));
      const before = scrollY;
      window.dispatchEvent(new Event('blur'));
      title.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
      await window.__e2e.settle();
      return scrollY - before;
    });
    expectEqual(moved, 0, 'scrolled');
  });
  await report.check('reloading further down does not jump back to the product in the address', async () => {
    await page.eval(() => document.querySelector('.shape-name[href="#idea"]').click());
    await page.waitFor(() => document.querySelector('.products-pin').dataset.step === '4');
    await page.eval(() => window.__e2e.to(window.__e2e.top('#precios')));
    expectEqual(await page.eval(() => location.hash), '', 'hash');
    await page.cli('reload');
    await page.ready();
    await pause(600);
    const top = await page.eval(() => Math.round(document.getElementById('precios').getBoundingClientRect().top));
    expect(Math.abs(top) < 200, `#precios is at ${top}px`);
  });
  await report.check('REQ-3 back returns to the previous product', async () => {
    await page.reopen('/#productos');
    await page.ready();
    await page.waitFor(() => document.querySelector('.products-pin').dataset.step === '1');
    await page.eval(() => document.querySelector('.shape-name[href="#idea"]').click());
    await page.waitFor(() => document.querySelector('.products-pin').dataset.step === '4');
    await page.eval(() => history.back());
    expect(await page.waitFor(() => document.querySelector('.products-pin').dataset.step === '1'), 'still on the last product');
  });
  await report.check('no console errors', async () => expectEqual(await page.problems(), [], 'errors'));
  return report;
}

async function sections(context) {
  const report = createReport('Home: sections, idea and contact (1440x900)');
  const page = createSession('home-sections', context);
  await page.start();
  await page.open('/');
  await page.ready();
  await report.check('with a campaign query, the header scrolls without reloading', async () => {
    await page.reopen('/?utm_source=facebook');
    await page.ready();
    await page.eval(() => {
      window.__same = true;
    });
    await page.cli('click', '.site-nav a[href="#precios"]');
    const landed = await page.waitFor(() => Math.abs(document.getElementById('precios').getBoundingClientRect().top) < innerHeight / 2);
    expectEqual([Boolean(landed), await page.eval(() => window.__same === true)], [true, true], 'landed, same page');
  });
  for (const id of ['como', 'precios', 'contacto']) {
    await report.check(`a link to #${id} lands on it`, async () => {
      await page.reopen(`/#${id}`);
      const landed = await page.waitFor((target) => {
        const { top } = document.getElementById(target).getBoundingClientRect();
        return top < innerHeight / 2 && top > -10;
      }, id);
      expect(landed, 'the section is not on screen');
    });
  }
  await report.check('REQ-4 the idea travels to WhatsApp', async () => {
    await page.reopen('/#idea');
    await page.ready();
    await page.waitFor(() => window.__e2e.shown(document.querySelector('.idea-form input')));
    await page.eval(() => {
      window.open = (...params) => {
        window.__opened = params;
        return null;
      };
    });
    await page.cli('fill', '.idea-form input', '   ');
    await page.cli('press', 'Enter');
    expectEqual(await page.eval(() => window.__opened ?? null), null, 'an empty idea');
    await page.cli('fill', '.idea-form input', 'sort my stock & $& more');
    await page.cli('press', 'Enter');
    const [address, target] = await page.eval(() => window.__opened);
    expectEqual(new URL(address).pathname, '/593963261688', 'number');
    expectEqual(new URL(address).searchParams.get('text'), 'Hi, this is my idea: sort my stock & $& more', 'message');
    expectEqual(target, '_blank', 'target');
  });
  await report.check('REQ-10 the contact links carry their number, message and address', async () => {
    const links = await page.eval(() =>
      [...document.querySelectorAll('#precios a, #contacto a')].filter(window.__e2e.shown).map((link) => {
        const url = new URL(link.href);
        return url.protocol === 'mailto:' ? link.href : `${url.origin}${url.pathname} ${url.searchParams.get('text')}`;
      }));
    const whatsapp = 'https://wa.me/593963261688';
    expectEqual(links, [
      `${whatsapp} Hi, I'd like the WhatsApp assistant for my business.`,
      `${whatsapp} Hi, I'd like to see a prototype of a custom system for my process.`,
      `${whatsapp} Hi, I'd like to book the 15-minute call.`,
      'mailto:contacto@aiworks.lat',
    ], 'links');
  });
  await report.check('REQ-5 only growth books appointments, and the three prices are shown', async () => {
    const cards = await page.eval(() => [...document.querySelectorAll('.prices > div')].map((card) => window.__e2e.text(card)));
    expectEqual(cards.map((text) => text.match(/\$(\d+)/)?.[1]), ['169', '49', '89'], 'prices');
    expect(/No appointments/.test(cards[1]) && /appointments in Google Calendar/.test(cards[2]), 'appointments in the wrong plan');
  });
  await report.check('no console errors on the home', async () => expectEqual(await page.problems(), [], 'errors'));
  return report;
}

function fits(width, height, locale) {
  return async function fit(context) {
    const report = createReport(`Home: everything fits (${width}x${height}, ${locale})`);
    const page = createSession(`fit-${width}x${height}-${locale}`, { ...context, width, height, locale });
    await page.start();
    await page.open('/');
    await page.ready();
    for (let index = 0; index < STEPS.length; index++) {
      await report.check(`REQ-2 ${STEPS[index]} has nothing cut or overlapping`, async () => {
        await page.eval((i) => window.__e2e.step(i), index);
        expectEqual(await page.eval(readCollisions), [], 'collisions');
      });
      if (index < 2) await page.screenshot(`fit-${width}x${height}-${locale}-${index}`);
    }
    return report;
  };
}

const readStacked = () => ({
  pinned: document.documentElement.classList.contains('pinned'),
  titles: [...document.querySelectorAll('.products :is(h1, h2)')].filter(window.__e2e.shown).length,
  bodies: [...document.querySelectorAll('.shape-body')].filter(window.__e2e.shown).length,
  messages: [...document.querySelectorAll('.talk li')].filter(window.__e2e.shown).length,
  notes: [...document.querySelectorAll('.product-note')].filter(window.__e2e.shown).length,
});
const STACKED = { pinned: false, titles: 5, bodies: 4, messages: 4, notes: 3 };

async function reducedMotion(context) {
  const report = createReport('Stacked version: reduced motion (1440x900)');
  const page = createSession('reduced', { ...context, reducedMotion: true });
  await page.start();
  await page.open('/');
  await page.ready();
  await report.check('REQ-6 every product is readable without motion', async () => {
    expectEqual(await page.eval(readStacked), STACKED, 'stacked');
    await page.screenshot('stacked-reduced', '--full');
  });
  await report.check('REQ-6 links reach the stacked products', async () => {
    await page.cli('click', '.product-hero .key');
    const landed = await page.waitFor(() => {
      const { top, bottom } = document.getElementById('idea').getBoundingClientRect();
      return top < innerHeight && bottom > 0;
    });
    expect(landed, '#idea is not on screen');
  });
  await report.check('no console errors with reduced motion', async () => expectEqual(await page.problems(), [], 'errors'));
  return report;
}

/** Text of the stacked shapes that falls outside its shape. */
const readCut = () => {
  const cut = [];
  const range = document.createRange();
  for (const shape of document.querySelectorAll('.shape')) {
    const box = shape.getBoundingClientRect();
    for (const item of shape.querySelectorAll('.shape-body :is(li, td, th, dt, dd, p, button)')) {
      range.selectNodeContents(item);
      const out = [...range.getClientRects()].some(
        (text) => text.width > 1 && (text.top < box.top || text.bottom > box.bottom || text.left < box.left || text.right > box.right),
      );
      if (out) cut.push(`${shape.className}: ${item.textContent.slice(0, 20)}`);
    }
  }
  return cut;
};

async function stackedFits(context) {
  const report = createReport('Stacked version: nothing is cut (es)');
  const page = createSession('stacked-fit', { ...context, reducedMotion: true, locale: 'es-EC' });
  await page.start();
  await page.open('/');
  await page.ready();
  for (const [width, height] of [[320, 568], [390, 700], [844, 390], [1280, 400], [1440, 900]]) {
    await report.check(`REQ-6 every example is whole at ${width}x${height}`, async () => {
      await page.cli('set', 'viewport', String(width), String(height));
      await pause(400);
      expectEqual(await page.eval(readCut), [], 'cut');
      if (width === 320) await page.screenshot('stacked-320', '--full');
    });
  }
  return report;
}

async function noScript(context) {
  const report = createReport('Stacked version: JavaScript off (390x844)');
  const page = createSession('noscript', { ...context, launchArgs: '--blink-settings=scriptEnabled=false', width: 390, height: 844, locale: 'es-EC' });
  await page.start();
  await page.open('/');
  await report.check('REQ-6 JavaScript off: every product is readable, in English', async () => {
    expectEqual(await page.eval(readStacked), STACKED, 'stacked');
    expectEqual(await page.eval(() => getComputedStyle(document.body).opacity), '1', 'body');
  });
  await report.check('REQ-4 JavaScript off: the idea form still leads to WhatsApp', async () => {
    const form = await page.eval(() => {
      const element = document.querySelector('.idea-form');
      return [element.action, element.querySelector('input').name];
    });
    expectEqual(form, ['https://wa.me/593963261688', 'text'], 'form');
  });
  await report.check('REQ-6 JavaScript off: headline and button are on the first screen', async () => {
    const bottom = await page.eval(() => Math.round(document.querySelector('.product-hero .key').getBoundingClientRect().bottom));
    expect(bottom < 844, `the button ends at ${bottom}px`);
  });
  return report;
}

async function noChunks(context) {
  const report = createReport('Stacked version: the scripts never arrive (1440x900, es)');
  const page = createSession('nochunks', { ...context, locale: 'es-EC' });
  await page.start();
  await page.cli('network', 'route', '**/_next/**/*.js', '--abort');
  await page.open('/');
  await report.check('REQ-6 the page shows itself and falls back to the stacked version', async () => {
    expect(await page.waitFor(() => getComputedStyle(document.body).opacity === '1'), 'the page stayed hidden');
    expect(await page.waitFor(() => !document.documentElement.classList.contains('pinned')), 'it is still pinned');
    await pause(300);
    expectEqual(await page.eval(readStacked), STACKED, 'stacked');
  });
  return report;
}

async function windowChanges(context) {
  const report = createReport('The window changes size (390x844)');
  const page = createSession('resize', { ...context, width: 390, height: 844 });
  await page.start();
  await page.open('/');
  await page.ready();
  await report.check('a phone keyboard leaves the idea in place', async () => {
    await page.eval(() => window.__e2e.step(4));
    await page.eval(() => document.querySelector('.idea-form input').focus());
    await page.cli('set', 'viewport', '390', '480');
    await pause(500);
    const state = await page.eval(() => [document.documentElement.classList.contains('pinned'), window.__e2e.shown(document.querySelector('.idea-form input'))]);
    expectEqual(state, [true, true], 'pinned and field');
    await page.cli('set', 'viewport', '390', '844');
    await page.eval(() => document.activeElement.blur());
  });
  await report.check('on a touch screen the address bar does not switch the layout', async () => {
    await page.eval(() => {
      window.__matchMedia = window.matchMedia;
      window.matchMedia = (query) => (query === '(pointer: fine)' ? { matches: false } : window.__matchMedia.call(window, query));
    });
    await page.cli('set', 'viewport', '390', '600');
    await pause(400);
    expectEqual(await page.eval(isPinned), true, 'pinned');
    await page.cli('set', 'viewport', '390', '844');
    await page.eval(() => {
      window.matchMedia = window.__matchMedia;
    });
  });
  const reading = (selector) => {
    const box = document.querySelector(selector).getBoundingClientRect();
    return { pinned: document.documentElement.classList.contains('pinned'), reading: box.top < innerHeight && box.bottom > 0 };
  };
  for (const [step, selector] of [[2, '.shape-sheet'], [null, '#precios']]) {
    await report.check(`turning the phone keeps ${selector} on screen, and back`, async () => {
      if (step === null) await page.eval(() => window.__e2e.to(window.__e2e.top('#precios')));
      else await page.eval((i) => window.__e2e.step(i), step);
      await page.cli('set', 'viewport', '844', '390');
      await pause(900);
      expectEqual(await page.eval(reading, selector), { pinned: false, reading: true }, 'turned');
      await page.cli('set', 'viewport', '390', '844');
      await pause(1500);
      expectEqual(await page.eval(reading, selector), { pinned: true, reading: true }, 'turned back');
    });
  }
  return report;
}

async function layoutChoice(context) {
  const report = createReport('Pinned or stacked: window height and arrival (1440x900)');
  const page = createSession('choice', context);
  await page.start();
  await page.open('/');
  await page.ready();
  for (const [width, height, pinned] of [[1440, 540, true], [1440, 530, false], [390, 620, true], [390, 600, false], [1440, 900, true]]) {
    await report.check(`REQ-6 ${width}x${height} is ${pinned ? 'pinned' : 'stacked'}`, async () => {
      await page.cli('set', 'viewport', String(width), String(height));
      await pause(400);
      expectEqual(await page.eval(isPinned), pinned, 'pinned');
    });
  }
  await report.check('coming from another page after a while, the home is pinned and complete', async () => {
    await page.reopen('/preguntas');
    await page.waitFor(() => !document.documentElement.classList.contains('pinned'));
    await page.cli('click', '.site-brand');
    expect(await page.waitFor(() => location.pathname === '/' && document.documentElement.classList.contains('pinned')), 'the home is stacked');
    await pause(1700);
    expectEqual(await page.eval(readStep), { step: 0, titles: 1, shapes: 4, bodies: 0 }, 'first screen');
  });
  await report.check('REQ-6 asking for less motion stacks the page at once', async () => {
    await page.cli('set', 'media', 'light', 'reduced-motion');
    expect(await page.waitFor(() => !document.documentElement.classList.contains('pinned')), 'it is still pinned');
    expectEqual(await page.eval(readStacked), STACKED, 'stacked');
  });
  return report;
}

export const home = [
  products,
  navigation,
  sections,
  fits(1440, 900, 'es-EC'),
  fits(1440, 620, 'es-EC'),
  fits(1024, 620, 'es-EC'),
  fits(390, 664, 'es-EC'),
  fits(360, 640, 'en-US'),
  fits(360, 640, 'es-EC'),
  reducedMotion,
  stackedFits,
  noScript,
  noChunks,
  windowChanges,
  layoutChoice,
];
