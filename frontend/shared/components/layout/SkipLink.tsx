'use client';

import { useTranslation } from '@/shared/hooks/useTranslation';

export function SkipLink() {
  const { t } = useTranslation();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-tinta focus:px-4 focus:py-2 focus:text-papel"
    >
      {t.header.skip}
    </a>
  );
}
