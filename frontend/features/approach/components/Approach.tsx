'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useTranslation } from '@/shared/hooks/useTranslation';

export function Approach() {
  const copy = useTranslation().t.approach;
  const line = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = line.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.drawn = '';
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="como" className="band">
        <div className="band-top">
          <h2 className="title title-l">{copy.heading}</h2>
          <div>
            <p className="lede soft">{copy.body}</p>
            <p className="band-more">
              <Link href="/como-trabajamos" className="text-link">
                {copy.more}
              </Link>
            </p>
          </div>
        </div>
        <ol ref={line} className="timeline">
          {copy.steps.map((step) => (
            <li key={step.when}>
              <strong>{step.when}</strong>
              <span className="soft">{step.what}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="tecnologia" className="band band-joined">
        <div className="band-top">
          <h2 className="title title-l">{copy.stack.heading}</h2>
          <p className="lede soft">{copy.stack.body}</p>
        </div>
        <dl className="layers">
          {copy.stack.layers.map((layer) => (
            <div key={layer.role}>
              <dt className="soft">{layer.role}</dt>
              <dd>{layer.tools}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
