'use client';

import { useCallback, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowLeft } from 'lucide-react';
import { fetchInbox, type Channel, type InboxItem, type InboxPage } from './api';
import { CHANNEL_NAMES } from './channels';
import { Conversation } from './Conversation';
import { formatRecent } from './format';
import { GreyBar, LoadFailed, Loading, QUIET_BUTTON } from './LoadStatus';
import { useLoad } from './useLoad';

const FILTERS: { label: string; channel: Channel | null }[] = [
  { label: 'Todas', channel: null },
  { label: CHANNEL_NAMES.web, channel: 'web' },
  { label: CHANNEL_NAMES.whatsapp, channel: 'whatsapp' },
];
const ROW = 'block min-h-[92px] w-full border-b border-l-4 border-b-[var(--regla)] py-3 pr-5 pl-4 text-left';

const rowId = (id: number) => `conversation-${id}`;

function Row({ item, selected, onSelect }: { item: InboxItem; selected: boolean; onSelect: () => void }) {
  return (
    <li>
      <button
        type="button"
        id={rowId(item.id)}
        aria-current={selected || undefined}
        onClick={onSelect}
        className={`${ROW} focus-visible:outline-offset-[-4px] ${
          selected ? 'border-l-[var(--marca)] bg-[var(--arena)]' : 'border-l-transparent hover:bg-[var(--arena)]'
        }`}
      >
        <span className="block truncate text-[16px] font-medium">{item.company ?? item.contact}</span>
        <span className="block truncate text-[15px]">{item.preview && `«${item.preview}»`}</span>
        <span className="flex justify-between gap-3 text-[13px] text-[var(--tinta-media)]">
          {CHANNEL_NAMES[item.channel]}
          <time dateTime={item.updatedAt}>{formatRecent(item.updatedAt)}</time>
        </span>
      </button>
    </li>
  );
}

function LoadingRows() {
  return (
    <>
      <Loading />
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className={`${ROW} space-y-2.5 border-l-transparent`}>
          <GreyBar className="h-4 w-1/2" />
          <GreyBar className="h-4 w-5/6" />
          <GreyBar className="h-3 w-1/4" />
        </div>
      ))}
    </>
  );
}

interface ListProps {
  channel: Channel | null;
  selectedId: number | null;
  onSelect: (id: number) => void;
  onExpired: () => void;
}

function List({ channel, selectedId, onSelect, onExpired }: ListProps) {
  const loadFirst = useCallback(() => fetchInbox(channel, null), [channel]);
  const { result, retry } = useLoad(loadFirst, onExpired);
  const [older, setOlder] = useState<InboxPage | null>(null);
  const [olderStatus, setOlderStatus] = useState<'idle' | 'loading' | 'failed'>('idle');

  if (!result) return <LoadingRows />;
  if (!result.ok) return <LoadFailed onRetry={retry} />;

  const shown = [...result.data.conversations, ...(older?.conversations ?? [])];
  const next = older ? older.next : result.data.next;
  if (!shown.length) return <p className="px-5 py-6">Todavía no hay conversaciones</p>;

  async function loadOlder() {
    if (olderStatus === 'loading') return;
    setOlderStatus('loading');
    const page = await fetchInbox(channel, next);
    if (page.ok) {
      setOlder((previous) => ({
        conversations: [...(previous?.conversations ?? []), ...page.data.conversations],
        next: page.data.next,
      }));
      setOlderStatus('idle');
    } else if (page.reason === 'expired') onExpired();
    else setOlderStatus('failed');
  }

  return (
    <>
      <ul>
        {shown.map((item) => (
          <Row key={item.id} item={item} selected={item.id === selectedId} onSelect={() => onSelect(item.id)} />
        ))}
      </ul>
      {olderStatus === 'failed' ? (
        <LoadFailed onRetry={loadOlder} />
      ) : (
        next && (
          <button type="button" className={`${QUIET_BUTTON} mx-5 my-3`} onClick={loadOlder}>
            {olderStatus === 'loading' ? 'Cargando…' : 'Ver más'}
          </button>
        )
      )}
    </>
  );
}

export function Inbox({ onExpired }: { onExpired: () => void }) {
  const [channel, setChannel] = useState<Channel | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const backButton = useRef<HTMLButtonElement>(null);

  // On a phone the focused element disappears with its pane, so the focus follows the visible one.
  function open(id: number) {
    flushSync(() => setSelectedId(id));
    if (backButton.current?.offsetParent) {
      window.scrollTo(0, 0);
      backButton.current.focus();
    }
  }

  function close() {
    const id = selectedId;
    flushSync(() => setSelectedId(null));
    if (id !== null) document.getElementById(rowId(id))?.focus();
  }

  return (
    <div className="lg:grid lg:h-[calc(100svh-65px)] lg:grid-cols-[24rem_minmax(0,1fr)]">
      <h1 className="sr-only">Bandeja</h1>
      <section
        aria-label="Conversaciones"
        className={`border-[var(--regla)] lg:block lg:overflow-y-auto lg:border-r ${selectedId === null ? '' : 'hidden'}`}
      >
        <div role="group" aria-label="Canal" className="flex gap-5 border-b border-[var(--regla)] px-5">
          {FILTERS.map(({ label, channel: value }) => (
            <button
              key={label}
              type="button"
              aria-pressed={channel === value}
              className="min-h-12 min-w-11 border-b-2 border-transparent text-[15px] aria-pressed:border-[var(--marca)] aria-pressed:font-medium"
              onClick={() => {
                setChannel(value);
                setSelectedId(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <List
          key={channel ?? 'all'}
          channel={channel}
          selectedId={selectedId}
          onSelect={open}
          onExpired={onExpired}
        />
      </section>
      <section
        aria-label="Conversación elegida"
        className={`lg:block lg:overflow-y-auto ${selectedId === null ? 'hidden' : ''}`}
      >
        {selectedId === null ? (
          <p className="px-5 py-6 text-[var(--tinta-media)]">Elige una conversación</p>
        ) : (
          <>
            <button ref={backButton} type="button" className={`${QUIET_BUTTON} mt-2 ml-5 gap-2 lg:hidden`} onClick={close}>
              <ArrowLeft aria-hidden size={18} />
              Volver
            </button>
            <Conversation key={selectedId} id={selectedId} onExpired={onExpired} />
          </>
        )}
      </section>
    </div>
  );
}
