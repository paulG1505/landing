'use client';

import { useId, useRef } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from '@/shared/hooks/useTranslation';
import { ChatIdentity } from './ChatIdentity';
import { Conversation } from './Conversation';
import { CHAT_COPY } from './copy';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ChatPanel({ isOpen, onClose }: Props) {
  const { locale } = useTranslation();
  const copy = CHAT_COPY[locale];
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== 'Tab' || !rootRef.current) return;
    const items = Array.from(rootRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (el) => el.offsetParent !== null,
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !rootRef.current.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !rootRef.current.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      hidden={!isOpen}
      onKeyDown={handleKeyDown}
      className="chat-panel"
    >
      <header className="chat-head">
        <ChatIdentity name={copy.title} statusLabel={copy.status} nameId={titleId} />
        <button type="button" onClick={onClose} aria-label={copy.close} className="chat-close">
          <X className="size-5" aria-hidden="true" />
        </button>
      </header>
      <Conversation tenant="aiworks" autoFocus={isOpen} />
    </div>
  );
}
