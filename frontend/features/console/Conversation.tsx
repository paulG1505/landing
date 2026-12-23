'use client';

import { useCallback } from 'react';
import { fetchConversation, type ConversationDetail, type Speaker } from './api';
import { formatDateTime } from './format';
import { CHANNEL_NAMES } from './channels';
import { GreyBar, LoadFailed, Loading } from './LoadStatus';
import { useLoad } from './useLoad';

const SPEAKERS: Record<Speaker, { name: string; style: string }> = {
  cliente: { name: 'Cliente', style: 'mr-auto bg-[var(--burbuja-cliente)] px-4 py-3' },
  karen: { name: 'Karen', style: 'ml-auto py-3' },
  persona: { name: 'Persona del equipo', style: 'ml-auto border border-[var(--tinta-media)] px-4 py-3' },
};

function Message({ speaker, text, time }: ConversationDetail['messages'][number]) {
  const { name, style } = SPEAKERS[speaker];
  return (
    <li className={`w-fit max-w-[min(85%,36rem)] rounded-[6px] ${style}`}>
      <p className="flex flex-wrap gap-x-3 text-[13px] text-[var(--tinta-media)]">
        <span className="font-medium">{name}</span>
        {time && <time dateTime={time}>{formatDateTime(time)}</time>}
      </p>
      <p className="mt-1 text-[16px] leading-normal break-words whitespace-pre-wrap">{text}</p>
    </li>
  );
}

function LoadingMessages() {
  return (
    <div className="space-y-4 px-5 py-6">
      <Loading />
      <GreyBar className="h-7 w-2/3" />
      <GreyBar className="h-5 w-1/2" />
      <GreyBar className="mt-8 h-20 w-3/5" />
      <GreyBar className="ml-auto h-20 w-3/5" />
      <GreyBar className="h-20 w-2/5" />
    </div>
  );
}

export function Conversation({ id, onExpired }: { id: number; onExpired: () => void }) {
  const load = useCallback(() => fetchConversation(id), [id]);
  const { result, retry } = useLoad(load, onExpired);

  if (!result) return <LoadingMessages />;
  if (!result.ok) {
    if (result.reason === 'missing') return <p className="px-5 py-6">Esta conversación ya no existe</p>;
    return <LoadFailed onRetry={retry} />;
  }

  const { channel, contact, company, jobTitle, createdAt, handledByPerson, messages } = result.data;
  return (
    <article className="px-5 py-6">
      <h2 className="text-[22px] leading-snug break-words">
        {[company ?? contact, jobTitle].filter(Boolean).join(' · ')}
      </h2>
      <p className="mt-1 text-[15px] text-[var(--tinta-media)]">
        {[CHANNEL_NAMES[channel], company && contact, formatDateTime(createdAt)].filter(Boolean).join(' · ')}
      </p>
      {handledByPerson && <p className="mt-1 text-[15px] font-medium">Atendida por una persona</p>}
      <ol className="mt-6 space-y-4 border-t border-[var(--regla)] pt-6">
        {messages.map((message, index) => (
          <Message key={index} {...message} />
        ))}
      </ol>
    </article>
  );
}
