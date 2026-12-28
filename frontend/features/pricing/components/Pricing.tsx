'use client';

import { useTranslation } from '@/shared/hooks/useTranslation';
import { newTabNotice, whatsappTextLink } from '@/shared/lib/whatsapp';

export function Pricing() {
  const { t, locale } = useTranslation();
  const { heading, intro, tax, items, terms, custom, cta, ctaMessage } = t.pricing;

  return (
    <section id="precios" className="band pricing">
      <div className="band-top">
        <h2 className="title title-l">{heading}</h2>
        <p className="lede soft">{intro}</p>
      </div>
      <div className="prices">
        {items.map((item) => (
          <div key={item.label}>
            <h3 className="price-label">{item.label}</h3>
            <p className="price-figure" aria-hidden="true">
              ${item.figure}
              <span className="price-unit soft">USD {tax}</span>
            </p>
            <p className="sr-only">{item.amount}</p>
            <p className="soft price-line">{item.line}</p>
          </div>
        ))}
      </div>
      <p className="soft pricing-terms">{terms}</p>
      <div className="actions">
        <a
          href={whatsappTextLink(ctaMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${cta} ${newTabNotice(locale)}`}
          className="key"
        >
          {cta}
        </a>
        <p className="pricing-custom">
          {custom.lead} {custom.amount}.{' '}
          <a
            href={whatsappTextLink(custom.message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${custom.cta} ${newTabNotice(locale)}`}
            className="text-link"
          >
            {custom.cta}
          </a>
        </p>
      </div>
    </section>
  );
}
