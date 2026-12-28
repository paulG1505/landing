import type { Locale } from '@/shared/lib/i18n/translations';
import { DEMO_PAGE_COPY } from '../copy';
import { DemoCta } from './DemoCta';
import { DemoDisclaimerDetail, DemoDisclaimerLine } from './DemoDisclaimer';
import { DemoSource } from './DemoSource';

export interface DemoHeading {
  name: string;
  isSectorExample: boolean;
  sectorLabel: string | null;
  expires: string | null;
  resting: boolean;
  source: string | null;
  consulted: string | null;
  showDisclaimer: boolean;
  takedownHref: string;
}

interface Props {
  heading: DemoHeading;
  bookingHref: string;
  locale: Locale;
}

function disclaimerProps(heading: DemoHeading) {
  return { name: heading.name, source: heading.source, consulted: heading.consulted, takedownHref: heading.takedownHref };
}

function Title({ heading, locale, className }: { heading: DemoHeading; locale: Locale; className: string }) {
  const t = DEMO_PAGE_COPY[locale];
  if (heading.isSectorExample) {
    const label = heading.sectorLabel ? `${t.exampleCompany}, ${heading.sectorLabel}` : t.exampleCompany;
    return <h1 className={className}>{label}</h1>;
  }
  return (
    <h1 className={className}>
      {t.prepared} {heading.name}
    </h1>
  );
}

function validityText(heading: DemoHeading, locale: Locale): string | null {
  const t = DEMO_PAGE_COPY[locale];
  return heading.resting ? t.resting : heading.expires ? t.expires(heading.expires) : null;
}

export function DemoContextPanel({ heading, bookingHref, locale }: Props) {
  const t = DEMO_PAGE_COPY[locale];
  const validity = validityText(heading, locale);
  return (
    <div className="demo-context">
      <Title heading={heading} locale={locale} className="title title-m break-words" />
      {heading.isSectorExample && <p className="lede soft">{t.sectorBanner}</p>}
      {heading.showDisclaimer && <DemoDisclaimerLine name={heading.name} locale={locale} className="small" />}
      {validity && <p className="small soft">{validity}</p>}
      <DemoSource source={heading.source} locale={locale} className="small soft" />
      {heading.showDisclaimer && <DemoDisclaimerDetail {...disclaimerProps(heading)} locale={locale} />}
      <div className="demo-context-cta">
        <DemoCta href={bookingHref} locale={locale} />
      </div>
    </div>
  );
}

export function DemoCompactHeader({ heading, locale }: Omit<Props, 'bookingHref'>) {
  const t = DEMO_PAGE_COPY[locale];
  const validity = validityText(heading, locale);
  return (
    <div className="demo-compact">
      <Title heading={heading} locale={locale} className="title title-s break-words" />
      {heading.isSectorExample ? (
        <p className="small soft">{t.sectorBanner}</p>
      ) : (
        <>
          {heading.showDisclaimer && <DemoDisclaimerLine name={heading.name} locale={locale} className="small" />}
          <p className="small soft demo-facts">
            {validity && <span>{validity}</span>}
            <DemoSource source={heading.source} locale={locale} inline />
          </p>
          {heading.showDisclaimer && <DemoDisclaimerDetail {...disclaimerProps(heading)} locale={locale} />}
        </>
      )}
    </div>
  );
}

export function DemoBelowFold({ bookingHref, locale }: Omit<Props, 'heading'>) {
  return (
    <div className="demo-below">
      <DemoCta href={bookingHref} locale={locale} />
    </div>
  );
}
