/** The demo already has the assistant on the page. */
export function isLauncherRoute(pathname: string | null): boolean {
  return pathname !== '/demo' && !pathname?.startsWith('/demo/');
}

export type CtaPosition = 'unknown' | 'on-screen' | 'off-screen';

export function isLauncherHidden({ isOpen, ctaPosition }: { isOpen: boolean; ctaPosition: CtaPosition }): boolean {
  return isOpen || ctaPosition !== 'off-screen';
}
