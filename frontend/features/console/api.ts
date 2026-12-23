import { API_URL } from '../../shared/components/ui/chat/api.ts';

const TIMEOUT_MS = 20_000;

export type LoginFailure =
  | { ok: false; reason: 'rejected' | 'busy' | 'network' | 'error' }
  | { ok: false; reason: 'wait'; minutes: number | null };

export type PasswordResult = { ok: true; challenge: string } | LoginFailure;
export type CodeResult = { ok: true } | LoginFailure;

async function post(path: string, body?: unknown): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(`${API_URL}/consola${path}`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', 'X-Consola': '1' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function waitMinutes(response: Response): number | null {
  const header = response.headers.get('Retry-After');
  if (!header || !/^\d+$/.test(header)) return null;
  return Math.max(1, Math.ceil(Number(header) / 60));
}

function readFailure(response: Response | null): LoginFailure {
  if (!response) return { ok: false, reason: 'network' };
  if (response.status === 401) return { ok: false, reason: 'rejected' };
  if (response.status === 429) return { ok: false, reason: 'wait', minutes: waitMinutes(response) };
  if (response.status === 503) return { ok: false, reason: 'busy' };
  return { ok: false, reason: 'error' };
}

export async function sendPassword(username: string, password: string): Promise<PasswordResult> {
  const response = await post('/login', { usuario: username, clave: password });
  if (!response?.ok) return readFailure(response);
  const body = (await response.json().catch(() => null)) as { desafio?: unknown } | null;
  return typeof body?.desafio === 'string' && body.desafio
    ? { ok: true, challenge: body.desafio }
    : { ok: false, reason: 'error' };
}

export async function sendCode(challenge: string, code: string): Promise<CodeResult> {
  const response = await post('/login/codigo', { desafio: challenge, codigo: code });
  return response?.ok ? { ok: true } : readFailure(response);
}

export async function signOut(): Promise<boolean> {
  const response = await post('/salir');
  return response !== null && (response.ok || response.status === 401);
}
