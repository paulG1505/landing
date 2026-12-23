import type { Metadata } from 'next';
import { ConsoleApp } from '@/features/console/ConsoleApp';

export const metadata: Metadata = {
  title: 'Consola | AIworks',
  robots: { index: false, follow: false },
};

export default function ConsolePage() {
  return <ConsoleApp />;
}
