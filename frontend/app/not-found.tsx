import type { Metadata } from 'next';
import { en } from '@/shared/lib/i18n/translations/en';
import { NotFoundMessage } from '@/shared/components/ui/NotFoundMessage';

export const metadata: Metadata = { title: en.meta.notFound };

// Next embeds this page in every route, /consola included, so it must not carry the site layout.
export default function NotFound() {
  return <NotFoundMessage />;
}
