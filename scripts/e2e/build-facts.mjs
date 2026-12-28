// Answers about the static build that grep cannot give, for verify-landing.sh. Usage: build-facts.mjs <fact> <out>
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { gzipSync } from 'node:zlib';
import { en } from '../../frontend/shared/lib/i18n/translations/en.ts';

const [fact, out] = process.argv.slice(2);
const html = readFileSync(join(out, 'index.html'), 'utf8');

const textOf = (markup) =>
  markup
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

const missing = (strings) => {
  const served = textOf(html);
  return strings.filter((text) => !served.includes(text));
};

const firstLoad = [...html.matchAll(/<script\b[^>]*>/g)]
  .map(([tag]) => (/\bnomodule\b/i.test(tag) ? null : tag.match(/\bsrc="([^"]+)"/)?.[1]))
  .filter(Boolean);

const chunks = () => join(out, '_next/static/chunks');

const facts = {
  headline() {
    const served = textOf(html.match(/<h1\b[\s\S]*?<\/h1>/)?.[0] ?? '');
    const wanted = en.products.hero.title;
    return served === wanted ? [] : [`h1 reads "${served}"`];
  },
  lede: () => missing([en.products.hero.body]),
  products: () => missing([en.products.assistant, en.products.bank, en.products.invoices, en.products.idea].flatMap(({ title, body, note }) => [title, body, note].filter(Boolean))),
  fonts() {
    const files = [...html.matchAll(/<link\b[^>]*\bas="font"[^>]*>/g)].map(([tag]) => tag.match(/href="[^"]*\/([^"/]+)"/)[1]);
    const faces = readdirSync(chunks())
      .filter((name) => name.endsWith('.css'))
      .flatMap((name) => readFileSync(join(chunks(), name), 'utf8').match(/@font-face\{[^}]*\}/g) ?? []);
    const families = files.map((file) => faces.find((face) => face.includes(file))?.match(/font-family:([^;}]+)/)[1] ?? file);
    return [...new Set(families)];
  },
  'first-load': () => [firstLoad.reduce((total, src) => total + gzipSync(readFileSync(join(out, src))).length, 0)],
  /** The head script as built: the bundler has dropped pieces of it before. */
  'head-script'() {
    const source = html.match(/<script>(\(function[\s\S]*?)<\/script>/)?.[1] ?? '';
    const run = (languages, matches) => {
      const root = { lang: 'en', dataset: {}, classes: [], classList: { add: (name) => root.classes.push(name) } };
      runInNewContext(source, {
        document: { documentElement: root },
        navigator: { languages },
        location: { pathname: '/' },
        localStorage: { getItem: () => null },
        matchMedia: () => ({ matches }),
        setTimeout: () => 0,
      });
      return `${root.lang} ${root.classes}`;
    };
    const got = [run(['es-EC'], true), run(['en-US'], true), run(['fr'], false)].join(' | ');
    return got === 'es pinned | en pinned | en ' ? [] : [`got "${got}"`];
  },
};

console.log(facts[fact]().join('\n'));
