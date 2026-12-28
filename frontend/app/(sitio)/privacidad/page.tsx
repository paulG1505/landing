import type { Metadata } from 'next';
import { PrivacyPolicy } from '@/features/legal/components/PrivacyPolicy';
import { SITE_URL } from '@/shared/constants/site';
import { en } from '@/shared/lib/i18n/translations/en';
import '../../pages.css';

export const metadata: Metadata = {
  title: en.legal.privacy.title,
  description:
    "Which personal data AIworks receives, what it is used for and how to exercise your rights under Ecuador's data protection law.",
  alternates: { canonical: `${SITE_URL}/privacidad` },
};

export default function PrivacyPage() {
  return <PrivacyPolicy />;
}
