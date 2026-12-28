import { newTabNotice } from '@/shared/lib/whatsapp';
import type { Locale } from '@/shared/lib/i18n/translations';
import { SECTOR_DEMOS } from '../data/sectorDemos';
import { DEMO_PAGE_COPY } from '../copy';

interface Props {
  askOwnHref: string;
  locale: Locale;
}

export function DemoGallery({ askOwnHref, locale }: Props) {
  const t = DEMO_PAGE_COPY[locale];
  return (
    <div className="page">
      <div className="demo-gallery-top">
        <h1 className="title title-l">{t.gallery.title}</h1>
        <p className="lede soft">{t.gallery.intro}</p>
      </div>

      <ul className="demo-list">
        {SECTOR_DEMOS.map((demo) => (
          <li key={demo.slug}>
            <a href={`#${demo.slug}`} className="demo-row">
              <span className="demo-row-sector title title-m">{t.sectorLabel[demo.sector]}</span>
              <span className="demo-row-who">
                <span className="demo-row-name">{demo.businessName}</span>
                <span className="small soft">{t.gallery.sectorDescription[demo.sector]}</span>
              </span>
              <span className="demo-row-ask bubble bubble-customer">{t.gallery.sampleQuestion[demo.sector]}</span>
              <span className="demo-row-open text-link">{t.gallery.open}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="demo-own">
        <p className="title title-s">{t.gallery.askOwnText}</p>
        <a
          href={askOwnHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.gallery.askOwn} ${newTabNotice(locale)}`}
          className="key"
        >
          {t.gallery.askOwn}
        </a>
      </div>
    </div>
  );
}
