import { newTabNotice } from '@/shared/lib/whatsapp';
import type { Locale } from '@/shared/lib/i18n/translations';
import { DEMO_PAGE_COPY } from '../copy';

interface Props {
  href: string;
  locale: Locale;
}

export function DemoCta({ href, locale }: Props) {
  const t = DEMO_PAGE_COPY[locale];
  return (
    <div className="demo-cta">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.book} ${newTabNotice(locale)}`}
        className="key"
      >
        {t.book}
      </a>
      <p className="small soft">{t.bookNote}</p>
      <p className="small soft">{t.price}</p>
    </div>
  );
}
