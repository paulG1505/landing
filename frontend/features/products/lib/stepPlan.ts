export const STEP_IDS = ['inicio', 'productos', 'servicios', 'facturas', 'idea'] as const;
export type StepId = (typeof STEP_IDS)[number];

const LAST = STEP_IDS.length - 1;
/** Each step holds one span of scroll around its own stop; the last one lingers before the page moves on. */
const SPANS = LAST + 0.6;
const LEAD = 0.4;

export function stepAt(scrolled: number, range: number): number {
  if (range <= 0) return 0;
  return Math.min(LAST, Math.max(0, Math.floor((scrolled / range) * SPANS + LEAD)));
}

export function stopOf(step: number, range: number): number {
  return Math.round((step / SPANS) * range);
}

export function stepOfHash(hash: string): number {
  return STEP_IDS.indexOf(hash.replace(/^#/, '') as StepId);
}
