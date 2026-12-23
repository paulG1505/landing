'use client';

import { useCallback, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchSummary, type MonthSummary } from './api';
import { currentMonth, formatUsd, monthLabel, shiftMonth } from './format';
import { GreyBar, LoadFailed, Loading } from './LoadStatus';
import { useLoad } from './useLoad';

const MONTHS_BACK = 24;
const MONTH_BUTTON =
  'inline-flex size-11 items-center justify-center aria-disabled:cursor-default aria-disabled:text-[var(--regla-arena)]';

const focusOnMount = (heading: HTMLElement | null) => heading?.focus();

const isEmpty = (data: MonthSummary) =>
  !data.web && !data.whatsapp && !data.leads && !data.handledByPerson && !data.costUsd;

function Figure({ label, value }: { label: string; value: number | undefined }) {
  return (
    <div className="flex flex-col-reverse justify-end border-t border-[var(--regla)] py-5">
      <dt className="text-[15px] text-[var(--tinta-media)]">{label}</dt>
      <dd className="tabular flex h-14 items-center text-[40px] leading-none">
        {value ?? <GreyBar className="h-9 w-16" />}
      </dd>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string | undefined }) {
  return (
    <div className="flex min-h-14 items-center justify-between gap-4 border-t border-[var(--regla)]">
      <dt>{label}</dt>
      <dd className="tabular">{value ?? <GreyBar className="h-5 w-20" />}</dd>
    </div>
  );
}

interface SummaryProps {
  focusHeading: boolean;
  onExpired: () => void;
}

export function Summary({ focusHeading, onExpired }: SummaryProps) {
  const [latest] = useState(() => currentMonth(new Date()));
  const [month, setMonth] = useState(latest);
  const oldest = shiftMonth(latest, -MONTHS_BACK);
  const load = useCallback(() => fetchSummary(month), [month]);
  const { result, retry } = useLoad(load, onExpired);
  const data = result?.ok ? result.data : undefined;

  return (
    <div className="mx-auto max-w-[60rem] px-5 py-8">
      <div className="flex items-center justify-between gap-4">
        <h1
          ref={focusHeading ? focusOnMount : undefined}
          tabIndex={-1}
          aria-live="polite"
          className="outline-none text-[32px] leading-tight"
        >
          {monthLabel(month)}
        </h1>
        <div className="-mr-4 flex">
          <button
            type="button"
            aria-label="Mes anterior"
            className={MONTH_BUTTON}
            aria-disabled={month === oldest}
            onClick={() => month !== oldest && setMonth(shiftMonth(month, -1))}
          >
            <ChevronLeft aria-hidden size={22} />
          </button>
          <button
            type="button"
            aria-label="Mes siguiente"
            className={MONTH_BUTTON}
            aria-disabled={month === latest}
            onClick={() => month !== latest && setMonth(shiftMonth(month, 1))}
          >
            <ChevronRight aria-hidden size={22} />
          </button>
        </div>
      </div>
      {!result && <Loading />}
      {result && !result.ok ? (
        <div className="-mx-5 mt-6">
          <LoadFailed onRetry={retry} />
        </div>
      ) : data && isEmpty(data) ? (
        <p className="mt-6 border-t border-[var(--regla)] py-6">Todavía no hay conversaciones en este mes</p>
      ) : (
        <>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 md:grid-cols-4">
            <Figure label="Contactos activos" value={data && data.web + data.whatsapp} />
            <Figure label="Web" value={data?.web} />
            <Figure label="WhatsApp" value={data?.whatsapp} />
            <Figure label="Pasaron al equipo" value={data?.leads} />
          </dl>
          <dl className="mt-4 border-b border-[var(--regla)]">
            <DetailRow label="Costo del modelo" value={data && formatUsd(data.costUsd)} />
            <DetailRow label="Atendidas por una persona" value={data && String(data.handledByPerson)} />
          </dl>
        </>
      )}
    </div>
  );
}
