'use client';

import { useTranslation } from '@/shared/hooks/useTranslation';
import { useLanguageStore } from '@/shared/store/useLanguageStore';
import type { Locale } from '@/shared/lib/i18n/translations';

const LANGUAGES: { code: Locale; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
];

export function LanguageSelector() {
  const { t, locale } = useTranslation();
  const setLocale = useLanguageStore((state) => state.setLocale);

  return (
    <div role="group" aria-label={t.header.languageLabel} className="language site-nav-wide">
      {LANGUAGES.map(({ code, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          title={name}
          aria-label={`${code.toUpperCase()}, ${name}`}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

/** On a phone the browser's language is nearly always right, so the way out is one quiet link in the footer. */
export function OtherLanguage() {
  const { locale } = useTranslation();
  const setLocale = useLanguageStore((state) => state.setLocale);
  const other = LANGUAGES.find(({ code }) => code !== locale) ?? LANGUAGES[0];

  return (
    <button type="button" lang={other.code} onClick={() => setLocale(other.code)} className="plain-link other-language">
      {other.name}
    </button>
  );
}
