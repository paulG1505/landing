import { newTabNotice } from '@/shared/lib/whatsapp';
import type { Locale } from '@/shared/lib/i18n/translations';
import { DEMO_PAGE_COPY } from '../copy';

interface Props {
  href: string;
  locale: Locale;
}

export function StickyBookingBar({ href, locale }: Props) {
  const t = DEMO_PAGE_COPY[locale];
  return (
    <div className="demo-bar">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.book} ${newTabNotice(locale)}`}
        className="key"
      >
        {t.bookShort}
      </a>
    </div>
  );
}
