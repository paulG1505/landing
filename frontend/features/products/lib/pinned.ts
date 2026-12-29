/** One screen that changes with the scroll needs height and motion; otherwise the products are stacked. */
export const PINNED_QUERY =
  '(prefers-reduced-motion: no-preference) and (min-height: 620px), (prefers-reduced-motion: no-preference) and (min-width: 901px) and (min-height: 540px)';

/** Runs in the <head>, so the layout is settled before the first paint. Without React to move the steps, it backs out. */
const SCRIPT = `(function () {
  try {
    var root = document.documentElement;
    if (!matchMedia('QUERY').matches) return;
    root.classList.add('pinned');
    setTimeout(function () { if (root.dataset.steps === undefined) root.classList.remove('pinned') }, 6000);
  } catch (e) {}
})();
`;

export function pinnedScript(): string {
  return SCRIPT.replace('QUERY', PINNED_QUERY);
}
