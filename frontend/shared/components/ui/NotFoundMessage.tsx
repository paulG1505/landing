'use client';

import Link from 'next/link';
import { StoreRehydrate } from '@/shared/components/providers/StoreRehydrate';
import { useTranslation } from '@/shared/hooks/useTranslation';
import { Wordmark } from './Wordmark';

export function NotFoundMessage() {
  const { t } = useTranslation();
  return (
    <main id="main" className="mx-auto max-w-md px-5 py-24">
      <StoreRehydrate />
      <Wordmark />
      <h1 className="heading-3 mt-6">{t.notFound.title}</h1>
      <Link href="/" className="link mt-4 inline-flex min-h-11 items-center">
        {t.notFound.home}
      </Link>
    </main>
  );
}
