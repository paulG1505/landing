'use client';

import Link from 'next/link';
import { OtherLanguage } from './LanguageSelector';
import { PORTAL_URL } from '@/shared/constants/site';
import { useTranslation } from '@/shared/hooks/useTranslation';

export function Footer() {
  const { t } = useTranslation();
  const copy = t.footer;

  return (
    <footer className="site-footer">
      <span>{copy.copyright}</span>
      <nav aria-label={copy.navLabel} className="site-footer-nav">
        <Link href="/como-trabajamos" className="plain-link">
          {copy.howWeWork}
        </Link>
        <Link href="/preguntas" className="plain-link">
          {copy.faq}
        </Link>
        <Link href="/privacidad" className="plain-link">
          {copy.privacy}
        </Link>
        <a href={PORTAL_URL} className="plain-link">
          {copy.portal}
        </a>
        <OtherLanguage />
      </nav>
    </footer>
  );
}
