'use client';

import { useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react';
import { Wordmark } from '@/shared/components/ui/Wordmark';
import { sendCode, sendPassword } from './api';
import { QUIET_BUTTON } from './LoadStatus';
import { CODE_LENGTH, challengeIsSpent, cleanCode, failureMessage } from './loginRules';

const FIELD =
  'block min-h-12 w-full rounded-[4px] border border-[var(--tinta-media)] bg-white px-3 text-[17px] text-[var(--tinta)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--marca)]';

interface FieldProps extends ComponentProps<'input'> {
  id: string;
  label: string;
  action?: ReactNode;
}

function Field({ id, label, action, className = '', ...input }: FieldProps) {
  return (
    <div className="relative">
      <label htmlFor={id} className="flex min-h-11 items-center text-[15px] font-medium">
        {label}
      </label>
      <input id={id} name={id} required className={`${FIELD} ${className}`} {...input} />
      {action && <div className="absolute top-0 right-0">{action}</div>}
    </div>
  );
}

function SubmitButton({ busy, busyLabel, children }: { busy: boolean; busyLabel: string; children: string }) {
  return (
    <button
      type="submit"
      aria-disabled={busy}
      className="action action-primary mt-6 w-full aria-disabled:cursor-default aria-disabled:opacity-70"
    >
      {busy ? busyLabel : children}
    </button>
  );
}

const ERROR_ID = 'login-error';

function ErrorMessage({ children }: { children: string | null }) {
  return (
    <p id={ERROR_ID} role="alert" className="mt-4 min-h-[3em] text-[15px] leading-normal font-medium">
      {children}
    </p>
  );
}

interface Challenge {
  token: string;
  startedAt: number;
  rejectedCodes: number;
}

interface LoginFormProps {
  notice: string | null;
  onSignedIn: () => void;
}

export function LoginForm({ notice, onSignedIn }: LoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [code, setCode] = useState('');
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [error, setError] = useState(notice);
  const [rejected, setRejected] = useState(false);
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  const passwordInput = useRef<HTMLInputElement>(null);
  const codeInput = useRef<HTMLInputElement>(null);

  function backToPassword(message: string | null) {
    setChallenge(null);
    setCode('');
    setRejected(false);
    setError(message);
  }

  async function submit(event: FormEvent, send: () => Promise<void>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    setError(null);
    setRejected(false);
    await send();
    sending.current = false;
    setBusy(false);
  }

  async function submitPassword() {
    const result = await sendPassword(username, password);
    if (!result.ok) {
      setError(failureMessage(result, 'password'));
      if (result.reason !== 'rejected') return;
      setRejected(true);
      return passwordInput.current?.focus();
    }
    setPassword('');
    setPasswordVisible(false);
    setChallenge({ token: result.challenge, startedAt: Date.now(), rejectedCodes: 0 });
  }

  async function submitCode(current: Challenge) {
    const result = await sendCode(current.token, code);
    if (result.ok) return onSignedIn();
    const message = failureMessage(result, 'code');
    if (result.reason !== 'rejected') return setError(message);

    const rejectedCodes = current.rejectedCodes + 1;
    if (challengeIsSpent(rejectedCodes, Date.now() - current.startedAt)) return backToPassword(message);
    setChallenge({ ...current, rejectedCodes });
    setCode('');
    setError(message);
    setRejected(true);
    codeInput.current?.focus();
  }

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[25rem] flex-col justify-center px-5 py-12">
      <Wordmark />
      {challenge ? (
        <form key="code" onSubmit={(event) => submit(event, () => submitCode(challenge))}>
          <h1 className="mt-2 mb-6 text-[32px] leading-tight">Código de 6 dígitos</h1>
          <Field
            id="code"
            label="Código"
            ref={codeInput}
            value={code}
            onChange={(event) => setCode(cleanCode(event.target.value))}
            autoComplete="one-time-code"
            inputMode="numeric"
            pattern={`[0-9]{${CODE_LENGTH}}`}
            title="Escribe los 6 dígitos"
            aria-invalid={rejected || undefined}
            aria-describedby={rejected ? `code-help ${ERROR_ID}` : 'code-help'}
            autoFocus
            className="tabular text-[24px] tracking-[0.3em]"
          />
          <p id="code-help" className="mt-2 text-[15px] text-[var(--tinta-media)]">
            Míralo en tu app de códigos.
          </p>
          <SubmitButton busy={busy} busyLabel="Entrando…">Entrar</SubmitButton>
          <button type="button" className={`${QUIET_BUTTON} mt-2`} onClick={() => !busy && backToPassword(null)}>
            Volver
          </button>
          <ErrorMessage>{error}</ErrorMessage>
        </form>
      ) : (
        <form key="password" onSubmit={(event) => submit(event, submitPassword)}>
          <h1 className="mt-2 mb-6 text-[32px] leading-tight">Consola</h1>
          <Field
            id="username"
            label="Usuario"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={32}
            aria-invalid={rejected || undefined}
            aria-describedby={rejected ? ERROR_ID : undefined}
            autoFocus={!username}
          />
          <div className="mt-3">
            <Field
              id="password"
              label="Contraseña"
              type={passwordVisible ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={256}
              ref={passwordInput}
              aria-invalid={rejected || undefined}
              aria-describedby={rejected ? ERROR_ID : undefined}
              autoFocus={Boolean(username)}
              action={
                <button
                  type="button"
                  className={`${QUIET_BUTTON} justify-end`}
                  aria-label={passwordVisible ? 'Ocultar contraseña' : 'Ver contraseña'}
                  onClick={() => setPasswordVisible((visible) => !visible)}
                >
                  {passwordVisible ? 'Ocultar' : 'Ver'}
                </button>
              }
            />
          </div>
          <SubmitButton busy={busy} busyLabel="Comprobando…">Continuar</SubmitButton>
          <ErrorMessage>{error}</ErrorMessage>
        </form>
      )}
    </div>
  );
}
