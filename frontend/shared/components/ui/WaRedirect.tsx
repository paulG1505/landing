export function WaRedirect({ href }: { href: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(href)})` }} />
      <div lang="es" className="page flex min-h-[calc(100svh-var(--header-h))] flex-col items-start justify-center gap-6">
        <h1 className="title title-m">Abriendo WhatsApp…</h1>
        <p>
          <a className="text-link inline-flex min-h-11 items-center" href={href}>
            Si no se abre, toque aquí para escribirnos por WhatsApp
          </a>
        </p>
      </div>
    </>
  );
}
