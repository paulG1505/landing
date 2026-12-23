import type { LoginFailure } from './api.ts';

export const CODE_LENGTH = 6;

export type LoginStep = 'password' | 'code';

const MAX_REJECTED_CODES = 3;
const CHALLENGE_LIFETIME_MS = 5 * 60_000;

export function cleanCode(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, CODE_LENGTH);
}

// The API answers the same 401 for a wrong code and for a dead challenge, which no code can open.
export function challengeIsSpent(rejectedCodes: number, ageMs: number): boolean {
  return rejectedCodes >= MAX_REJECTED_CODES || ageMs >= CHALLENGE_LIFETIME_MS;
}

export function failureMessage(failure: LoginFailure, step: LoginStep): string {
  switch (failure.reason) {
    case 'rejected':
      return step === 'password' ? 'Usuario o contraseña incorrectos' : 'Usuario, contraseña o código incorrectos';
    case 'wait':
      if (failure.minutes === null) return 'Demasiados intentos. Prueba más tarde';
      return `Demasiados intentos. Prueba en ${failure.minutes} ${failure.minutes === 1 ? 'minuto' : 'minutos'}`;
    case 'busy':
      return 'El servidor está ocupado. Prueba de nuevo en unos segundos';
    case 'network':
      return 'No se pudo conectar. Revisa tu conexión y prueba de nuevo';
    case 'error':
      return 'Algo falló. Prueba de nuevo';
  }
}
