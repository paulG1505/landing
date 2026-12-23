'use client';

import { useState, useSyncExternalStore } from 'react';
import { Wordmark } from '@/shared/components/ui/Wordmark';
import { signOut } from './api';
import { LoginForm } from './LoginForm';

type Placement = 'checking' | 'framed' | 'top';

const subscribe = () => () => {};
const readPlacement = (): Placement => (window.top === window.self ? 'top' : 'framed');
// The exported HTML must not carry the login: a frame without scripts would show it.
const readServerPlacement = (): Placement => 'checking';

function OpenSession({ onSignedOut }: { onSignedOut: () => void }) {
  const [failed, setFailed] = useState(false);

  async function leave() {
    setFailed(false);
    if (await signOut()) onSignedOut();
    else setFailed(true);
  }

  return (
    <>
      <header className="flex min-h-16 items-center justify-between border-b border-[var(--regla)] px-5">
        <Wordmark />
        <button type="button" className="link inline-flex min-h-11 items-center text-[15px]" onClick={leave}>
          Salir
        </button>
      </header>
      <div className="px-5 py-8">
        <h1 className="text-[32px] leading-tight">Consola</h1>
        <p className="mt-3">Entraste correctamente.</p>
        <p role="alert" className="mt-3 font-medium">
          {failed && 'No se pudo cerrar la sesión. Prueba de nuevo'}
        </p>
      </div>
    </>
  );
}

export function ConsoleApp() {
  const placement = useSyncExternalStore(subscribe, readPlacement, readServerPlacement);
  const [signedIn, setSignedIn] = useState(false);

  if (placement === 'framed') return null;
  return (
    <main id="main">
      {placement === 'checking' && <p className="px-5 py-12 text-[var(--tinta-media)]">Comprobando…</p>}
      {placement === 'top' &&
        (signedIn ? (
          <OpenSession onSignedOut={() => setSignedIn(false)} />
        ) : (
          <LoginForm onSignedIn={() => setSignedIn(true)} />
        ))}
    </main>
  );
}
