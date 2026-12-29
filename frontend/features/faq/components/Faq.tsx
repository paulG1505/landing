'use client';

import { useTranslation } from '@/shared/hooks/useTranslation';

export function Faq() {
  const { t } = useTranslation();
  const copy = t.faq;

  return (
    <article className="page">
      <header className="page-head">
        <h1 className="title title-l">
          {copy.title.before} {copy.title.highlight}
        </h1>
      </header>

      <div className="page-rows">
        {copy.items.map((item) => (
          <section key={item.question} className="page-row">
            <h2 className="title title-m">{item.question}</h2>
            <p className="page-prose">{item.answer}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
