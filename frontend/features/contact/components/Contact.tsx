'use client';

import { CONTACT_INFO } from '@/shared/constants';
import { useTranslation } from '@/shared/hooks/useTranslation';
import { newTabNotice, whatsappTextLink } from '@/shared/lib/whatsapp';

export function Contact() {
  const { t, locale } = useTranslation();
  const copy = t.cta;

  return (
    <section id="contacto" className="band">
      <h2 className="title title-xl">{copy.heading}</h2>
      <p className="lede soft contact-body">{copy.description}</p>
      <div className="actions">
        <a
          href={whatsappTextLink(copy.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${copy.whatsapp} ${newTabNotice(locale)}`}
          className="key"
        >
          {copy.whatsapp}
        </a>
        <a href={`mailto:${CONTACT_INFO.email}`} className="text-link">
          {CONTACT_INFO.email}
        </a>
      </div>
    </section>
  );
}
