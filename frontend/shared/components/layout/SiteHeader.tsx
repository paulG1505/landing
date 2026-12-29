'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LanguageSelector } from './LanguageSelector';
import { Wordmark } from '@/shared/components/ui/Wordmark';
import { PORTAL_URL } from '@/shared/constants/site';
import { useTranslation } from '@/shared/hooks/useTranslation';

const HOME_PATHS = ['/', '/index.html'];

export function SiteHeader() {
  const { t } = useTranslation();
  const isHome = HOME_PATHS.includes(usePathname());

  // Next does nothing when the address already has that hash; the browser scrolls every time.
  const SectionLink = isHome ? 'a' : Link;
  // Without the path, a campaign query in the address does not turn the click into a reload.
  const base = isHome ? '' : '/';

  return (
    <header className="site-header" data-home={isHome || undefined}>
      <Link href="/" aria-label={t.header.homeLabel} className="site-brand">
        <Wordmark />
      </Link>
      <nav aria-label={t.header.navLabel} className="site-nav">
        <SectionLink href={`${base}#productos`} className="plain-link site-nav-wide">
          {t.header.nav.products}
        </SectionLink>
        <SectionLink href={`${base}#como`} className="plain-link site-nav-wide">
          {t.header.nav.howWeWork}
        </SectionLink>
        <SectionLink href={`${base}#precios`} className="plain-link site-nav-wide">
          {t.header.nav.pricing}
        </SectionLink>
        <a href={PORTAL_URL} className="plain-link">
          {t.header.signIn}
        </a>
      </nav>
      <LanguageSelector />
    </header>
  );
}
