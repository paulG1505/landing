import type { Metadata } from 'next';
import { PORTAL_URL } from '@/shared/constants/site';

export const metadata: Metadata = {
  title: 'Portal de clientes | AIworks',
  robots: { index: false, follow: false },
};

export default function ConsolePage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${PORTAL_URL}`} />
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(PORTAL_URL)})` }} />
      <main id="main" className="mx-auto max-w-md px-4 py-24 text-center">
        <h1>Abriendo el portal de clientes…</h1>
        <p className="mt-4">
          <a className="inline-flex min-h-11 items-center underline" href={PORTAL_URL}>
            Si no se abre, toque aquí para entrar al portal
          </a>
        </p>
      </main>
    </>
  );
}
