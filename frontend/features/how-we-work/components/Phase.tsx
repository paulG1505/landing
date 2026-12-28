interface PhaseProps {
  order: number;
  phaseLabel: string;
  title: string;
  description: string;
  deliverable: string;
  deliverableLabel: string;
}

export function Phase({ order, phaseLabel, title, description, deliverable, deliverableLabel }: PhaseProps) {
  return (
    <li className="page-row">
      <h2 className="title title-m">
        <span className="phase-order">
          <span className="sr-only">{phaseLabel} </span>
          {order}
        </span>{' '}
        {title}
      </h2>
      <div>
        <p className="lede">{description}</p>
        <dl className="phase-receipt">
          <dt>{deliverableLabel}</dt>
          <dd>{deliverable}</dd>
        </dl>
      </div>
    </li>
  );
}
