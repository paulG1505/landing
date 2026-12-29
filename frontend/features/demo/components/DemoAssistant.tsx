'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChatIdentity } from '@/shared/components/ui/chat/ChatIdentity';
import { Conversation, type DemoConversationOptions } from '@/shared/components/ui/chat/Conversation';
import { DEMO_MAX_CHARS, fetchTenantInfo } from '@/shared/components/ui/chat/api';
import type { EndedKind } from '@/shared/components/ui/chat/endedReply';
import { CHAT_COPY, DEMO_COPY } from '@/shared/components/ui/chat/copy';
import { CONTACT_INFO } from '@/shared/constants';
import { useTranslation } from '@/shared/hooks/useTranslation';
import '@/app/chat.css';
import { demoTenantId, parseDemoHash } from '@/shared/lib/demoSlug';
import { bookingUrl, buildBookingMessage, buildTakedownMessage, formatExpiry, pickSuggestions, shouldShowBookingBar, shouldShowDisclaimer } from '../lib/demoView';
import { findSectorDemo, isDemoSector } from '../data/sectorDemos';
import { DEMO_PAGE_COPY } from '../copy';
import { DemoBelowFold, DemoCompactHeader, DemoContextPanel, type DemoHeading } from './DemoContext';
import { phaseForHash, phaseFromInfo, phaseOnEnded, type DemoState } from '../lib/demoPhase';
import { DemoGallery } from './DemoGallery';
import { DemoNotice } from './DemoNotice';
import { StickyBookingBar } from './StickyBookingBar';

export function DemoAssistant() {
  const { locale } = useTranslation();
  const t = DEMO_PAGE_COPY[locale];
  const [view, setView] = useState<DemoState>({ phase: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [userMessages, setUserMessages] = useState(0);
  const [endedKind, setEndedKind] = useState<EndedKind | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setUserMessages(0);
      setEndedKind(null);
      const hash = parseDemoHash(window.location.hash);
      const immediate = phaseForHash(hash);
      if (immediate) return setView(immediate);
      if (hash.kind !== 'slug') return;
      setView({ phase: 'loading' });
      const result = await fetchTenantInfo(demoTenantId(hash.slug), controller.signal);
      if (controller.signal.aborted) return;
      setView(phaseFromInfo(hash.slug, result));
    };
    void load();
    const onHashChange = () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      setAttempt((n) => n + 1);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      controller.abort();
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [attempt]);

  const handleProgress = useCallback<NonNullable<DemoConversationOptions['onProgress']>>(
    ({ userMessages: count, ended }) => {
      setUserMessages(count);
      setEndedKind(ended);
      setView((v) => phaseOnEnded(v, ended));
    },
    [],
  );

  const isConversation = view.phase === 'ok' || view.phase === 'resting';
  const conversation = isConversation ? view : null;
  const slug = conversation?.slug ?? '';
  const info = conversation?.info ?? null;
  const sectorDemo = findSectorDemo(slug);
  const isSectorExample = info?.type === 'demo_sector';
  const sectorKey = info && isDemoSector(info.sector) ? info.sector : (sectorDemo?.sector ?? null);

  const whatsappHref = (message: string) => bookingUrl(CONTACT_INFO.whatsapp, message);
  const genericHref = whatsappHref(t.genericMessage);

  const bookingHref = useMemo(() => {
    if (!info) return '';
    const subject = isSectorExample ? t.sectorMessageSubject(info.businessName) : info.businessName;
    return bookingUrl(CONTACT_INFO.whatsapp, buildBookingMessage(locale, subject, slug));
  }, [info, isSectorExample, locale, slug, t]);

  const heading: DemoHeading | null = info
    ? {
        name: info.businessName,
        isSectorExample,
        sectorLabel: sectorKey ? t.sectorLabel[sectorKey] : null,
        expires: formatExpiry(info.expires),
        resting: view.phase === 'resting',
        source: info.source,
        consulted: info.consulted,
        showDisclaimer: shouldShowDisclaimer(info.type),
        takedownHref: whatsappHref(buildTakedownMessage(locale, info.businessName, slug)),
      }
    : null;

  const demoOptions: DemoConversationOptions = { maxChars: DEMO_MAX_CHARS, bookingHref, onProgress: handleProgress };

  return (
    <div>
      {view.phase === 'loading' && (
        <p role="status" className="page demo-notice lede soft">
          {t.loading}
        </p>
      )}

      {view.phase === 'gallery' && (
        <DemoGallery askOwnHref={whatsappHref(t.gallery.askOwnMessage)} locale={locale} />
      )}

      {(view.phase === 'unavailable' || view.phase === 'error') && (
        <DemoNotice
          kind={view.phase}
          href={genericHref}
          locale={locale}
          onRetry={() => setAttempt((n) => n + 1)}
        />
      )}

      {conversation && info && heading && (
        <>
          <div className="demo-talk">
            <aside className="demo-aside">
              <DemoContextPanel heading={heading} bookingHref={bookingHref} locale={locale} />
            </aside>

            <div className="demo-stage">
              <DemoCompactHeader heading={heading} locale={locale} />
              <div className="demo-panel">
                <div className="demo-panel-head">
                  <ChatIdentity name={info.businessName} statusLabel={isSectorExample ? CHAT_COPY[locale].status : DEMO_COPY[locale].prospectStatus} />
                </div>
                <Conversation
                  key={slug}
                  tenant={demoTenantId(slug)}
                  welcome={
                    isSectorExample
                      ? DEMO_COPY[locale].welcome(info.businessName)
                      : DEMO_COPY[locale].prospectWelcome(info.businessName)
                  }
                  suggestions={pickSuggestions(info.suggestions, DEMO_COPY[locale].suggestions)}
                  showFooter={false}
                  whatsappFallback={false}
                  demo={demoOptions}
                />
              </div>
              {shouldShowBookingBar(userMessages, endedKind) && <StickyBookingBar href={bookingHref} locale={locale} />}
            </div>
          </div>
          <DemoBelowFold bookingHref={bookingHref} locale={locale} />
        </>
      )}
    </div>
  );
}
