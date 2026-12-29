export const LOCALE_KEY = 'aiworks-language';

/**
 * Runs in the <head>: the saved choice wins, then the first of the browser's languages we speak, then English.
 * One plain literal on purpose: Turbopack drops pieces when it folds concatenated templates.
 */
const SCRIPT = `(function () {
  var root = document.documentElement, locale;
  try { locale = JSON.parse(localStorage.getItem('aiworks-language')).state.locale } catch (e) {}
  if (locale !== 'es' && locale !== 'en') {
    locale = (navigator.languages || [navigator.language])
      .map(function (tag) { return String(tag).slice(0, 2).toLowerCase() })
      .filter(function (tag) { return tag === 'es' || tag === 'en' })[0] || 'en';
  }
  if (locale === 'en' || location.pathname.indexOf('/consola') === 0) return;
  root.lang = locale;
  root.dataset.localePending = '';
  setTimeout(function () { delete root.dataset.localePending }, 2500);
})();
`;

export function localeScript(): string {
  return SCRIPT;
}
