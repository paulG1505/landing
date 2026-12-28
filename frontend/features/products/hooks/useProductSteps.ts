import { useEffect, useState, type RefObject } from 'react';
import { PINNED_QUERY } from '../lib/pinned';
import { STEP_IDS, stepAt, stepOfHash, stopOf } from '../lib/stepPlan';

export function useProductSteps(track: RefObject<HTMLElement | null>): number {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const isPinned = () => root.classList.contains('pinned');
    const range = () => (track.current?.offsetHeight ?? 0) - window.innerHeight;
    const top = () => track.current?.offsetTop ?? 0;
    let shown = 0;
    let place: { element: Element; top: number } | null = null;
    const sync = () => {
      shown = stepAt(window.scrollY - top(), range());
      setStep(shown);
      const element = [...document.querySelectorAll('#main > section, .product')].findLast(
        (candidate) =>
          candidate.getClientRects().length > 0 && candidate.getBoundingClientRect().top < window.innerHeight / 2,
      );
      place = element ? { element, top: element.getBoundingClientRect().top } : null;
    };
    root.dataset.steps = '';

    const goTo = (target: number, focus: boolean) => {
      const article = document.getElementById(STEP_IDS[target]);
      if (isPinned()) {
        window.scrollTo({ top: top() + stopOf(target, range()), behavior: 'instant' });
      } else {
        article?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      if (focus) article?.querySelector<HTMLElement>('h1, h2')?.focus({ preventScroll: true });
    };

    const followHash = () => {
      const target = stepOfHash(window.location.hash);
      if (target >= 0) goTo(target, false);
    };

    /** Without this, reloading further down the page would jump back to the product in the address. */
    const dropStaleHash = () => {
      const target = stepOfHash(window.location.hash);
      if (target < 0) return;
      const box = (isPinned() ? track.current : document.getElementById(STEP_IDS[target]))?.getBoundingClientRect();
      if (!box) return;
      const away = box.bottom < 100 || box.top > window.innerHeight || (isPinned() && shown !== target);
      if (away) window.history.replaceState(null, '', window.location.pathname + window.location.search);
    };

    /** The keyboard and screen readers also reach the products that are off: show the one that takes the focus. */
    let left: Element | null = null;
    const onLeave = () => {
      left = document.activeElement;
    };
    const onFocus = (event: FocusEvent) => {
      const target = event.target as Element;
      // Coming back to the tab focuses the same element again: the visitor may be reading further down.
      const returning = target === left;
      left = null;
      if (returning) return;
      // The names belong to the first screen, and a mouse press focuses them before the click.
      if (!isPinned() || target.matches('.shape-name')) return;
      const step = stepOfHash(`#${target.closest('.product')?.id}`);
      if (step >= 0 && step !== shown) goTo(step, false);
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
      if (!link || link.pathname !== window.location.pathname) return;
      const target = stepOfHash(link.hash);
      if (target < 0) return;
      event.preventDefault();
      if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
      goTo(target, true);
    };

    /** Both layouts have different heights: keep the visitor on what they were reading. */
    const switchLayout = () => {
      const pinned = window.matchMedia(PINNED_QUERY).matches;
      if (pinned === isPinned()) return;
      // Where the visitor was before the window changed: the new size has already moved everything.
      const was = place;
      const step = isPinned() ? shown : Math.max(0, stepOfHash(`#${was?.element.id}`));
      const atTop = window.scrollY === 0;
      root.classList.toggle('pinned', pinned);
      if (!was || atTop) return;
      if (track.current?.contains(was.element)) goTo(step, false);
      else window.scrollBy({ top: was.element.getBoundingClientRect().top - Math.max(0, was.top), behavior: 'instant' });
    };

    // On a phone the keyboard and the address bar also change the height: only the width counts there.
    let width = window.innerWidth;
    const heightCounts = () =>
      window.matchMedia('(pointer: fine)').matches && !document.activeElement?.matches('input, textarea');
    const onResize = () => {
      if (window.innerWidth !== width || heightCounts()) {
        width = window.innerWidth;
        switchLayout();
      }
      sync();
    };
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let arrived = false;
    const onScroll = () => {
      sync();
      if (arrived) dropStaleHash();
    };

    const frame = requestAnimationFrame(() => {
      sync();
      // Coming from another page, the layout chosen in the <head> may be missing or out of date.
      switchLayout();
      followHash();
      sync();
      arrived = true;
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('hashchange', followHash);
    document.addEventListener('click', onClick);
    document.addEventListener('focusin', onFocus);
    window.addEventListener('blur', onLeave);
    motion.addEventListener('change', switchLayout);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', followHash);
      document.removeEventListener('click', onClick);
      document.removeEventListener('focusin', onFocus);
      window.removeEventListener('blur', onLeave);
      motion.removeEventListener('change', switchLayout);
    };
  }, [track]);

  return step;
}
