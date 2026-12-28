'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '@/shared/hooks/useTranslation';
import { useUIStore } from '@/shared/store/useUIStore';
import '@/app/chat.css';
import { AssistantMark } from './AssistantMark';
import { LAUNCHER_LABEL } from './launcherCopy';
import { isLauncherHidden, isLauncherRoute, type CtaPosition } from './launcherState';

const ChatPanel = dynamic(() => import('./ChatPanel'), { ssr: false });

export function ChatLauncher() {
  const { locale } = useTranslation();
  const pathname = usePathname();
  const isOpen = useUIStore((s) => s.isChatOpen);
  const openChat = useUIStore((s) => s.openChat);
  const closeChat = useUIStore((s) => s.closeChat);
  const [loaded, setLoaded] = useState(false);
  if (isOpen && !loaded) setLoaded(true);
  const chatOpener = useUIStore((s) => s.chatOpener);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (wasOpen.current && !isOpen) {
      const isValid = chatOpener && chatOpener !== document.body && document.contains(chatOpener);
      const target = isValid ? chatOpener : buttonRef.current;
      target?.focus();
    }
    wasOpen.current = isOpen;
  }, [isOpen, chatOpener]);

  const [isPhone, setIsPhone] = useState(true);
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 900px)');
    const update = () => setIsPhone(phone.matches);
    const frame = requestAnimationFrame(update);
    phone.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      phone.removeEventListener('change', update);
    };
  }, []);

  const [ctaReport, setCtaReport] = useState<{ path: string | null; position: CtaPosition }>({
    path: null,
    position: 'unknown',
  });
  const ctaPosition = ctaReport.path === pathname ? ctaReport.position : 'unknown';
  useEffect(() => {
    const report = (position: CtaPosition) => setCtaReport({ path: pathname, position });
    // On a phone the products fill the width, and the launcher would cover them.
    const covered = isPhone ? [...document.querySelectorAll('[data-hides-launcher]')] : [];
    if (covered.length === 0 || typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => report('off-screen'));
      return () => cancelAnimationFrame(frame);
    }
    const onScreen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) onScreen.add(target);
          else onScreen.delete(target);
        }
        report(onScreen.size > 0 ? 'on-screen' : 'off-screen');
      },
      { rootMargin: '-15% 0px 0px 0px' },
    );
    covered.forEach((element) => io.observe(element));
    return () => io.disconnect();
  }, [pathname, isPhone]);

  const routeEnabled = isLauncherRoute(pathname);
  const hidden = isLauncherHidden({ isOpen, ctaPosition });

  if (!routeEnabled) return null;

  return (
    <>
      <div
        className={`fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-5 z-40 ${
          hidden ? 'invisible' : ''
        }`}
        aria-hidden={ctaPosition !== 'off-screen' && !isOpen ? true : undefined}
      >
        <button
          ref={buttonRef}
          type="button"
          onClick={openChat}
          aria-label={LAUNCHER_LABEL[locale]}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          tabIndex={ctaPosition !== 'off-screen' && !isOpen ? -1 : undefined}
          className="chat-launcher"
        >
          <AssistantMark />
        </button>
      </div>
      {loaded && <ChatPanel isOpen={isOpen} onClose={closeChat} />}
    </>
  );
}
