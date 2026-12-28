'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { translations } from '@/shared/lib/i18n/translations';
import { useLanguageStore } from '@/shared/store/useLanguageStore';

type PageTitle = keyof typeof translations.en.meta;

const TITLES: Record<string, PageTitle> = {
  '/': 'home',
  '/como-trabajamos': 'howWeWork',
  '/preguntas': 'faq',
  '/privacidad': 'privacy',
  '/demo': 'demo',
};

/** The HTML is served in English; this hands the page over to the visitor's language before it is seen. */
export function LocaleSync({ title }: { title?: PageTitle }) {
  const locale = useLanguageStore((state) => state.locale);
  const pathname = usePathname();
  const adopted = useRef(false);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!adopted.current) {
      adopted.current = true;
      useLanguageStore.getState().adoptLocale();
      if (useLanguageStore.getState().locale !== locale) return;
    }
    root.lang = locale;
    delete root.dataset.localePending;
  }, [locale]);

  useEffect(() => {
    const key = title ?? TITLES[pathname.replace(/\.html$/, '').replace(/(.)\/$/, '$1')];
    if (!key) return;
    const wanted = translations[locale].meta[key];
    const apply = () => {
      if (document.title !== wanted) document.title = wanted;
    };
    apply();
    // Next writes its own title after hydration, in the language the page was served in.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [locale, pathname, title]);

  return null;
}
