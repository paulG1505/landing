import type { Metadata } from 'next';
import { Wordmark } from '@/shared/components/ui/Wordmark';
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
      <div className="site-header">
        <span className="site-brand">
          <Wordmark />
        </span>
      </div>
      <main id="main" lang="es" className="page flex min-h-[calc(100svh-var(--header-h))] flex-col items-start justify-center gap-6">
        <h1 className="title title-m">Abriendo el portal de clientes…</h1>
        <p>
          <a className="text-link inline-flex min-h-11 items-center" href={PORTAL_URL}>
            Si no se abre, toque aquí para entrar al portal
          </a>
        </p>
      </main>
    </>
  );
}
