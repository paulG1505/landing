import type { Metadata } from 'next';
import { HowWeWork } from '@/features/how-we-work';
import { SITE_URL } from '@/shared/constants/site';
import { en } from '@/shared/lib/i18n/translations/en';
import '../../pages.css';

export const metadata: Metadata = {
  title: en.howWeWork.page.title,
  description: en.howWeWork.page.description,
  alternates: { canonical: `${SITE_URL}/como-trabajamos` },
};

export default function HowWeWorkPage() {
  return <HowWeWork />;
}
