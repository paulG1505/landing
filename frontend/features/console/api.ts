import { API_URL } from '../../shared/components/ui/chat/api.ts';

const TIMEOUT_MS = 20_000;

export type LoginFailure =
  | { ok: false; reason: 'rejected' | 'busy' | 'network' | 'error' }
  | { ok: false; reason: 'wait'; minutes: number | null };

export type PasswordResult = { ok: true; challenge: string } | LoginFailure;
export type CodeResult = { ok: true } | LoginFailure;

interface Reply {
  ok: boolean;
  status: number;
  headers: Headers;
  body: unknown;
}

async function request(path: string, init: RequestInit): Promise<Reply | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${API_URL}/consola${path}`, {
      ...init,
      credentials: 'include',
      signal: controller.signal,
    });
    const { ok, status, headers } = response;
    return { ok, status, headers, body: await response.json().catch(() => null) };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function post(path: string, body?: unknown): Promise<Reply | null> {
  return request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Consola': '1' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

function waitMinutes(response: Reply): number | null {
  const header = response.headers.get('Retry-After');
  if (!header || !/^\d+$/.test(header)) return null;
  return Math.max(1, Math.ceil(Number(header) / 60));
}

function readFailure(response: Reply | null): LoginFailure {
  if (!response) return { ok: false, reason: 'network' };
  if (response.status === 401) return { ok: false, reason: 'rejected' };
  if (response.status === 429) return { ok: false, reason: 'wait', minutes: waitMinutes(response) };
  if (response.status === 503) return { ok: false, reason: 'busy' };
  return { ok: false, reason: 'error' };
}

export async function sendPassword(username: string, password: string): Promise<PasswordResult> {
  const response = await post('/login', { usuario: username, clave: password });
  if (!response?.ok) return readFailure(response);
  const body = response.body as { desafio?: unknown } | null;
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

export type Channel = 'web' | 'whatsapp';
const SPEAKERS = ['cliente', 'karen', 'persona'] as const;
export type Speaker = (typeof SPEAKERS)[number];

export interface MonthSummary {
  web: number;
  whatsapp: number;
  leads: number;
  handledByPerson: number;
  costUsd: number;
}

interface ConversationHeader {
  id: number;
  channel: Channel;
  contact: string;
  company: string | null;
  jobTitle: string | null;
}

export interface InboxItem extends ConversationHeader {
  updatedAt: string;
  preview: string;
}

export interface InboxPage {
  conversations: InboxItem[];
  next: string | null;
}

export interface ConversationDetail extends ConversationHeader {
  handledByPerson: boolean;
  createdAt: string;
  messages: { speaker: Speaker; text: string; time: string | null }[];
}

export type LoadResult<T> = { ok: true; data: T } | { ok: false; reason: 'expired' | 'missing' | 'failed' };

interface WireHeader {
  id: number;
  canal: Channel;
  contacto: string;
  empresa: string | null;
  cargo: string | null;
}

interface WireSummary {
  web: number;
  whatsapp: number;
  leads: number;
  atendidas_humano: number;
  costo_usd: number;
}

interface WireInbox {
  conversaciones: (WireHeader & { actualizada: string; vista_previa: string })[];
  siguiente: string | null;
}

interface WireConversation extends WireHeader {
  atendida_humano: boolean;
  creada: string;
  mensajes: { quien: Speaker; texto: string; hora: string | null }[];
}

async function load<Wire, T>(path: string, read: (body: Wire) => T): Promise<LoadResult<T>> {
  const response = await request(path, { method: 'GET', cache: 'no-store' });
  if (response?.status === 401) return { ok: false, reason: 'expired' };
  if (response?.status === 404) return { ok: false, reason: 'missing' };
  if (!response?.ok) return { ok: false, reason: 'failed' };
  try {
    return { ok: true, data: read(response.body as Wire) };
  } catch {
    return { ok: false, reason: 'failed' };
  }
}

function readCount(value: number): number {
  if (!Number.isFinite(value)) throw new TypeError('Expected a number');
  return value;
}

function readSpeaker(value: Speaker): Speaker {
  if (!SPEAKERS.includes(value)) throw new TypeError('Unknown speaker');
  return value;
}

function readHeader(wire: WireHeader): ConversationHeader {
  return {
    id: wire.id,
    channel: wire.canal,
    contact: wire.contacto,
    company: wire.empresa,
    jobTitle: wire.cargo,
  };
}

export function fetchSummary(month: string): Promise<LoadResult<MonthSummary>> {
  return load(`/resumen?mes=${month}`, (wire: WireSummary) => ({
    web: readCount(wire.web),
    whatsapp: readCount(wire.whatsapp),
    leads: readCount(wire.leads),
    handledByPerson: readCount(wire.atendidas_humano),
    costUsd: readCount(wire.costo_usd),
  }));
}

export function fetchInbox(channel: Channel | null, before: string | null): Promise<LoadResult<InboxPage>> {
  const query = new URLSearchParams();
  if (channel) query.set('canal', channel);
  if (before) query.set('antes', before);
  const search = query.toString();
  return load(`/conversaciones${search && `?${search}`}`, (wire: WireInbox) => ({
    conversations: wire.conversaciones.map((item) => ({
      ...readHeader(item),
      updatedAt: item.actualizada,
      preview: item.vista_previa,
    })),
    next: wire.siguiente,
  }));
}

export function fetchConversation(id: number): Promise<LoadResult<ConversationDetail>> {
  return load(`/conversaciones/${id}`, (wire: WireConversation) => ({
    ...readHeader(wire),
    handledByPerson: wire.atendida_humano,
    createdAt: wire.creada,
    messages: wire.mensajes.map(({ quien, texto, hora }) => ({ speaker: readSpeaker(quien), text: texto, time: hora })),
  }));
}
