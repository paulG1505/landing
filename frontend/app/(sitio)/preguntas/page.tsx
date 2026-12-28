import type { Metadata } from 'next';
import { Faq } from '@/features/faq';
import { FaqStructuredData } from '@/shared/components/seo/FaqStructuredData';
import { SITE_URL } from '@/shared/constants/site';
import { en } from '@/shared/lib/i18n/translations/en';
import '../../pages.css';

export const metadata: Metadata = {
  title: en.faq.page.title,
  description: en.faq.page.description,
  alternates: { canonical: `${SITE_URL}/preguntas` },
};

export default function FaqPage() {
  return (
    <>
      <FaqStructuredData />
      <Faq />
    </>
  );
}
