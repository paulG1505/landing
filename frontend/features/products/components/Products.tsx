'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import { useTranslation } from '@/shared/hooks/useTranslation';
import { useProductSteps } from '../hooks/useProductSteps';
import { STEP_IDS } from '../lib/stepPlan';
import { AssistantFigure, BankFigure, InvoiceFigure } from './figures';
import { IdeaForm } from './IdeaForm';
import './products.css';

interface StepProps {
  index: number;
  step: number;
  shape: string;
  name: string;
  title: string;
  body: string;
  note?: string;
  actions?: ReactNode;
  children: ReactNode;
}

function ProductStep({ index, step, shape, name, title, body, note, actions, children }: StepProps) {
  const id = STEP_IDS[index];
  return (
    <article id={id} className="product" data-on={step === index || undefined} aria-labelledby={`${id}-title`}>
      <div className="product-copy">
        <h2 id={`${id}-title`} className="title title-l" tabIndex={-1}>
          {title}
        </h2>
        <p className="lede soft">{body}</p>
        {actions && <div className="actions">{actions}</div>}
      </div>
      <div className={`shape shape-${shape}`}>
        <a href={`#${id}`} className="shape-name">
          {name}
        </a>
        <div className="shape-body">{children}</div>
      </div>
      {note && <p className="product-note small soft">{note}</p>}
    </article>
  );
}

function IdeaLink({ children }: { children: ReactNode }) {
  return (
    <a href="#idea" className="text-link">
      {children}
    </a>
  );
}

export function Products() {
  const { t } = useTranslation();
  const { hero, assistant, bank, invoices, idea, label } = t.products;
  const track = useRef<HTMLElement>(null);
  const step = useProductSteps(track);

  return (
    <section ref={track} className="products" aria-label={label} data-hides-launcher="">
      <div className="products-pin" data-step={step}>
        <div id={STEP_IDS[0]} className="product product-hero" data-on={step === 0 || undefined}>
          <div className="product-copy">
            <h1 className="title title-xl" tabIndex={-1}>
              {hero.title}
            </h1>
            <p className="lede soft">{hero.body}</p>
            <div className="actions">
              <a href="#idea" className="key">
                {hero.cta}
              </a>
              <a href="#productos" className="text-link">
                {hero.more}
              </a>
            </div>
          </div>
        </div>

        <ProductStep
          index={1}
          step={step}
          shape="chat"
          {...assistant}
          actions={
            <>
              <Link href="/demo" className="key">
                {assistant.cta}
              </Link>
              <a href="#precios" className="text-link">
                {assistant.pricing}
              </a>
            </>
          }
        >
          <AssistantFigure copy={assistant} />
        </ProductStep>
        <ProductStep index={2} step={step} shape="sheet" {...bank} actions={<IdeaLink>{bank.cta}</IdeaLink>}>
          <BankFigure copy={bank} />
        </ProductStep>
        <ProductStep index={3} step={step} shape="page" {...invoices} actions={<IdeaLink>{invoices.cta}</IdeaLink>}>
          <InvoiceFigure copy={invoices} />
        </ProductStep>
        <ProductStep index={4} step={step} shape="pill" {...idea}>
          <IdeaForm copy={idea} />
        </ProductStep>
      </div>
    </section>
  );
}
