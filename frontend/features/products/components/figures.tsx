import type { CSSProperties } from 'react';
import type { Translation } from '@/shared/lib/i18n/translations';

type Copy = Translation['products'];

const order = (index: number) => ({ '--i': index }) as CSSProperties;

export function AssistantFigure({ copy }: { copy: Copy['assistant'] }) {
  return (
    <ol className="talk">
      {copy.messages.map((message, index) => (
        <li key={message} className={index % 2 ? 'talk-reply' : undefined} style={order(index)}>
          <span className="sr-only">{index % 2 ? copy.assistant : copy.customer}: </span>
          {message}
        </li>
      ))}
    </ol>
  );
}

export function BankFigure({ copy }: { copy: Copy['bank'] }) {
  return (
    <table className="match">
      <thead>
        <tr>
          <th scope="col">{copy.head[0]}</th>
          <td />
          <th scope="col">{copy.head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {copy.rows.map(([amount, invoice], index) => (
          <tr key={invoice} style={order(index)}>
            <td>{amount}</td>
            <td className="match-line" />
            <td>{invoice}</td>
          </tr>
        ))}
        <tr className="match-pending">
          <td>{copy.pending[0]}</td>
          <td />
          <td>{copy.pending[1]}</td>
        </tr>
      </tbody>
    </table>
  );
}

export function InvoiceFigure({ copy }: { copy: Copy['invoices'] }) {
  return (
    <div className="sheet">
      <p className="sheet-title">{copy.heading}</p>
      <dl>
        {copy.fields.map(([name, value], index) => (
          <div key={name} style={order(index)}>
            <dt>{name}</dt>
            <dd>
              <span>{value}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p>{copy.result}</p>
    </div>
  );
}
