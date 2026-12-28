'use client';

import { useId, useState } from 'react';
import { displayHost } from '@/shared/lib/publicUrl';
import { newTabNotice } from '@/shared/lib/whatsapp';
import type { Locale } from '@/shared/lib/i18n/translations';
import { DEMO_PAGE_COPY } from '../copy';
import { formatConsulted } from '../lib/demoView';

interface Props {
  name: string;
  source: string | null;
  consulted: string | null;
  takedownHref: string;
  locale: Locale;
}

export function DemoDisclaimerLine({ name, locale, className }: Pick<Props, 'name' | 'locale'> & { className: string }) {
  return <p className={className}>{DEMO_PAGE_COPY[locale].disclaimer.line(name)}</p>;
}

export function DemoDisclaimerDetail({ name, source, consulted, takedownHref, locale }: Props) {
  const t = DEMO_PAGE_COPY[locale];
  const d = t.disclaimer;
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const consultedDate = formatConsulted(consulted);
  const host = source ? displayHost(source) : null;
  return (
    <div className="demo-disclosure">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="text-link demo-toggle"
      >
        {d.toggle}
      </button>
      <div id={panelId} hidden={!open} className="demo-disclosure-panel small soft">
        <p>
          {d.sourceBefore}{' '}
          {source && host ? (
            <a
              href={source}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${host} ${newTabNotice(locale)}`}
              className="text-link chat-inline-link"
            >
              {host}
            </a>
          ) : (
            t.sourceFallback
          )}
          {consultedDate ? d.consultedOn(consultedDate) : ''}
          {d.sourceAfter}
        </p>
        <p>{d.notAffiliated(name)}</p>
        <p>{d.example}</p>
        <p>{d.takedownIntro(name)}</p>
        <a
          href={takedownHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${d.takedownAction} ${newTabNotice(locale)}`}
          className="chat-ghost"
        >
          {d.takedownAction}
        </a>
      </div>
    </div>
  );
}
