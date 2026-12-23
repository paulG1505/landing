export const QUIET_BUTTON = 'link inline-flex min-h-11 min-w-11 items-center text-[15px]';

export function LoadFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <p role="alert" className="flex flex-wrap items-center gap-x-3 px-5 py-6">
      No se pudo cargar.
      <button type="button" className={QUIET_BUTTON} onClick={onRetry}>
        Reintentar
      </button>
    </p>
  );
}

export function Loading() {
  return (
    <span role="status" className="sr-only">
      Cargando…
    </span>
  );
}

export function GreyBar({ className }: { className: string }) {
  return <span aria-hidden className={`block rounded-[2px] bg-[var(--arena-hover)] ${className}`} />;
}
