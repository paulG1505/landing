import { newTabNotice } from '@/shared/lib/whatsapp';
import type { Locale } from '@/shared/lib/i18n/translations';
import { DEMO_PAGE_COPY } from '../copy';

interface Props {
  kind: 'unavailable' | 'error';
  href: string;
  locale: Locale;
  onRetry?: () => void;
}

export function DemoNotice({ kind, href, locale, onRetry }: Props) {
  const t = DEMO_PAGE_COPY[locale];
  const isError = kind === 'error';
  return (
    <div className="page demo-notice">
      <h1 className="title title-l">{isError ? t.error : t.unavailable}</h1>
      <p className="lede soft">{isError ? t.errorText : t.unavailableText}</p>
      <div className="demo-actions">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.whatsapp} ${newTabNotice(locale)}`}
          className="key"
        >
          {t.whatsapp}
        </a>
        {isError && onRetry && (
          <button type="button" onClick={onRetry} className="chat-ghost">
            {t.retryLoad}
          </button>
        )}
      </div>
    </div>
  );
}
