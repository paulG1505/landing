import type { Metadata } from 'next';
import Link from 'next/link';
import { Wordmark } from '@/shared/components/ui/Wordmark';

export const metadata: Metadata = { title: 'Página no encontrada | AIworks' };

// Next embeds this page in every route, /consola included, so it must not carry the site layout.
export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-md px-5 py-24">
      <Wordmark />
      <h1 className="heading-3 mt-6">Esta página no existe</h1>
      <Link href="/" className="link mt-4 inline-flex min-h-11 items-center">
        Ir al inicio
      </Link>
    </main>
  );
}
