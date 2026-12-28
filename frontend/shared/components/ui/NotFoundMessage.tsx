'use client';

import Link from 'next/link';
import { LocaleSync } from '@/shared/components/providers/LocaleSync';
import { useTranslation } from '@/shared/hooks/useTranslation';
import { Wordmark } from './Wordmark';

export function NotFoundMessage() {
  const { t } = useTranslation();
  return (
    <>
      <LocaleSync title="notFound" />
      <header className="site-header">
        <Link href="/" aria-label={t.header.homeLabel} className="site-brand">
          <Wordmark />
        </Link>
      </header>
      <main id="main" className="page flex min-h-[calc(100svh-var(--header-h))] flex-col items-start justify-center gap-12">
        <h1 className="title title-l">{t.notFound.title}</h1>
        <Link href="/" className="key">
          {t.notFound.home}
        </Link>
      </main>
    </>
  );
}
