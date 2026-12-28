import { create } from 'zustand';
import { LOCALE_KEY } from '@/shared/lib/i18n/locale';
import type { Locale } from '@/shared/lib/i18n/translations';

interface LanguageState {
  locale: Locale;
  /** The visitor picked it: remember it. */
  setLocale: (locale: Locale) => void;
  /** Takes the language the head script settled on, without storing anything. */
  adoptLocale: () => void;
}

export const useLanguageStore = create<LanguageState>()((set) => ({
  locale: 'en',
  setLocale: (locale) => {
    set({ locale });
    try {
      localStorage.setItem(LOCALE_KEY, JSON.stringify({ state: { locale }, version: 0 }));
    } catch {
      // Storage can be blocked; the choice still holds for this visit.
    }
  },
  adoptLocale: () => set({ locale: document.documentElement.lang === 'es' ? 'es' : 'en' }),
}));
