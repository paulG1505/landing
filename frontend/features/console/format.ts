const MONTHS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

const ecuador = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Guayaquil',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const usd = new Intl.NumberFormat('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const DAY_MS = 24 * 60 * 60_000;

function inEcuador(date: Date) {
  const parts = Object.fromEntries(ecuador.formatToParts(date).map(({ type, value }) => [type, value]));
  return {
    year: parts.year,
    date: `${parts.day} ${MONTHS[Number(parts.month) - 1].slice(0, 3)}`,
    time: `${parts.hour}:${parts.minute}`,
  };
}

function dateLabel(iso: string, now: Date): string {
  const { year, date } = inEcuador(new Date(iso));
  return year === inEcuador(now).year ? date : `${date} ${year}`;
}

export function currentMonth(now: Date): string {
  return now.toISOString().slice(0, 7);
}

export function shiftMonth(month: string, delta: number): string {
  const [year, number] = month.split('-').map(Number);
  return currentMonth(new Date(Date.UTC(year, number - 1 + delta, 1)));
}

export function monthLabel(month: string): string {
  const [year, number] = month.split('-');
  const name = MONTHS[Number(number) - 1];
  return `${name[0].toUpperCase()}${name.slice(1)} ${year}`;
}

export function formatDateTime(iso: string, now = new Date()): string {
  return `${dateLabel(iso, now)} ${inEcuador(new Date(iso)).time}`;
}

export function formatRecent(iso: string, now = new Date()): string {
  const label = dateLabel(iso, now);
  if (label === dateLabel(now.toISOString(), now)) return inEcuador(new Date(iso)).time;
  const yesterday = new Date(now.getTime() - DAY_MS).toISOString();
  return label === dateLabel(yesterday, now) ? 'ayer' : label;
}

export function formatUsd(amount: number): string {
  return `USD ${usd.format(amount)}`;
}
