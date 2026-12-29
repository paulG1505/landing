'use client';

import Link from 'next/link';
import { CONTACT_INFO } from '@/shared/constants';
import { useTranslation } from '@/shared/hooks/useTranslation';
import { parseRichText } from '@/shared/lib/richText';
import { newTabNotice } from '@/shared/lib/whatsapp';

export function PrivacyPolicy() {
  const { t, locale } = useTranslation();
  const p = t.legal.privacy;

  const withLinks = (text: string) =>
    parseRichText(text).map((segment, i) => {
      if (segment.kind === 'text') return segment.text;
      if (segment.kind === 'email') {
        return (
          <a key={i} href={`mailto:${CONTACT_INFO.email}`} className="text-link text-tinta">
            {CONTACT_INFO.email}
          </a>
        );
      }
      return (
        <a
          key={i}
          href={segment.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${segment.text} ${newTabNotice(locale)}`}
          className="text-link text-tinta"
        >
          {segment.text}
        </a>
      );
    });

  return (
    <article className="page">
      <header className="page-head">
        <div className="flex flex-col items-start gap-5">
          <Link href="/" className="text-link inline-flex min-h-11 items-center">
            {t.legal.back}
          </Link>
          <h1 className="title title-l">{p.title}</h1>
          <p className="small soft">{p.updated}</p>
        </div>
        <p className="lede">{p.intro}</p>
      </header>

      <div className="page-rows">
        {p.sections.map((section) => (
          <section key={section.title} className="page-row">
            <h2 className="title title-s">{section.title}</h2>
            <div className="page-prose soft">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{withLinks(paragraph)}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
