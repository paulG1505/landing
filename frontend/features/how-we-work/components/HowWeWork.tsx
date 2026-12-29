'use client';

import { useTranslation } from '@/shared/hooks/useTranslation';
import { TECHNOLOGIES } from '../data/technologies';
import { Phase } from './Phase';

export function HowWeWork() {
  const { t } = useTranslation();
  const copy = t.howWeWork;

  return (
    <article className="page">
      <header className="page-head">
        <h1 className="title title-l">
          <span className="block">{copy.title.before}</span> <span className="block">{copy.title.highlight}</span>
        </h1>
        <p className="lede">{copy.subtitle}</p>
      </header>

      <ol className="page-rows">
        {copy.phases.map((phase, index) => (
          <Phase
            key={phase.number}
            order={index + 1}
            phaseLabel={copy.phaseLabel}
            title={phase.title}
            description={phase.description}
            deliverable={phase.deliverable}
            deliverableLabel={copy.deliverableLabel}
          />
        ))}
      </ol>

      <section aria-labelledby="stack-title" className="page-row">
        <h2 id="stack-title" className="title title-m">
          {copy.stackLabel}
        </h2>
        <ul className="stack-list">
          {TECHNOLOGIES.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
