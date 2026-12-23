import type { Metadata } from 'next';
import { NotFoundMessage } from '@/shared/components/ui/NotFoundMessage';

export const metadata: Metadata = { title: 'Página no encontrada | AIworks' };

// Next embeds this page in every route, /consola included, so it must not carry the site layout.
export default function NotFound() {
  return <NotFoundMessage />;
}
