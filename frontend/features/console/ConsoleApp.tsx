'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Wordmark } from '@/shared/components/ui/Wordmark';
import { fetchSummary, signOut } from './api';
import { currentMonth } from './format';
import { Inbox } from './Inbox';
import { LoginForm } from './LoginForm';
import { QUIET_BUTTON } from './LoadStatus';
import { Summary } from './Summary';

type Placement = 'checking' | 'framed' | 'top';
type Session = 'checking' | 'open' | 'justSignedIn' | 'closed' | 'expired';
type View = 'summary' | 'inbox';

const subscribe = () => () => {};
const readPlacement = (): Placement => (window.top === window.self ? 'top' : 'framed');
// The exported HTML must not carry the login: a frame without scripts would show it.
const readServerPlacement = (): Placement => 'checking';

const VIEWS: { view: View; label: string }[] = [
  { view: 'summary', label: 'Resumen' },
  { view: 'inbox', label: 'Bandeja' },
];

interface OpenSessionProps {
  justSignedIn: boolean;
  onSignedOut: () => void;
  onExpired: () => void;
}

function OpenSession({ justSignedIn, onSignedOut, onExpired }: OpenSessionProps) {
  const [focusHeading, setFocusHeading] = useState(justSignedIn);
  const [view, setView] = useState<View>('summary');
  const [signOutFailed, setSignOutFailed] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const leavingNow = useRef(false);

  async function leave() {
    if (leavingNow.current) return;
    leavingNow.current = true;
    setLeaving(true);
    setSignOutFailed(false);
    if (await signOut()) return onSignedOut();
    leavingNow.current = false;
    setLeaving(false);
    setSignOutFailed(true);
  }

  return (
    <>
      <header className="flex min-h-16 items-center gap-3 border-b border-[var(--regla)] px-5">
        <Wordmark className="mr-auto text-[20px] sm:text-[24px]" />
        <nav aria-label="Consola" className="flex gap-3 self-stretch sm:gap-6">
          {VIEWS.map(({ view: value, label }) => (
            <button
              key={value}
              type="button"
              aria-current={view === value ? 'page' : undefined}
              className="min-h-11 border-b-2 border-transparent text-[15px] focus-visible:outline-offset-[-4px]! aria-[current]:border-[var(--marca)] aria-[current]:font-medium"
              onClick={() => {
                setFocusHeading(false);
                setView(value);
              }}
            >
              {label}
            </button>
          ))}
        </nav>
        <button type="button" aria-disabled={leaving} className={`${QUIET_BUTTON} justify-end`} onClick={leave}>
          {leaving ? 'Saliendo…' : 'Salir'}
        </button>
      </header>
      {signOutFailed && (
        <p role="alert" className="border-b border-[var(--regla)] px-5 py-3 font-medium">
          No se pudo cerrar la sesión. Prueba de nuevo
        </p>
      )}
      {view === 'summary' ? (
        <Summary focusHeading={focusHeading} onExpired={onExpired} />
      ) : (
        <Inbox onExpired={onExpired} />
      )}
    </>
  );
}

function ConsoleSession() {
  const [session, setSession] = useState<Session>('checking');
  const expire = useCallback(() => setSession('expired'), []);

  // The session cookie is not readable from the page, so only the API can tell if it is alive.
  useEffect(() => {
    let stale = false;
    fetchSummary(currentMonth(new Date())).then((result) => {
      if (!stale) setSession(!result.ok && result.reason === 'expired' ? 'closed' : 'open');
    });
    return () => {
      stale = true;
    };
  }, []);

  if (session === 'checking') return <Checking />;
  if (session === 'open' || session === 'justSignedIn') {
    return (
      <OpenSession
        justSignedIn={session === 'justSignedIn'}
        onSignedOut={() => setSession('closed')}
        onExpired={expire}
      />
    );
  }
  return (
    <LoginForm
      notice={session === 'expired' ? 'Tu sesión venció' : null}
      onSignedIn={() => setSession('justSignedIn')}
    />
  );
}

function Checking() {
  return <p className="px-5 py-12 text-[var(--tinta-media)]">Comprobando…</p>;
}

export function ConsoleApp() {
  const placement = useSyncExternalStore(subscribe, readPlacement, readServerPlacement);

  if (placement === 'framed') return null;
  return <main id="main">{placement === 'checking' ? <Checking /> : <ConsoleSession />}</main>;
}
