import type { Metadata } from "next";
import { SiteHeader } from "@/shared/components/layout/SiteHeader";
import { Footer } from "@/shared/components/layout/Footer";
import { ChatLauncher } from "@/shared/components/ui/chat/ChatLauncher";
import { StructuredData } from "@/shared/components/seo/StructuredData";
import { SkipLink } from "@/shared/components/layout/SkipLink";
import { LocaleSync } from "@/shared/components/providers/LocaleSync";
import { SITE_URL } from "@/shared/constants/site";
import { en } from "@/shared/lib/i18n/translations/en";

const DESCRIPTION =
  "AIworks builds products with AI: a WhatsApp assistant that is ready to use, and custom systems designed around the way your business works.";

export const metadata: Metadata = {
  title: {
    default: en.meta.home,
    template: "%s | AIworks"
  },
  description: DESCRIPTION,
  keywords: [
    "AI product studio",
    "custom AI software",
    "WhatsApp AI assistant",
    "bank reconciliation automation",
    "invoice data extraction",
    "productos con inteligencia artificial",
    "asistente de WhatsApp con IA",
    "software a medida con IA Ecuador"
  ],
  authors: [{ name: "AIworks", url: SITE_URL }],
  creator: "AIworks",
  publisher: "AIworks",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "es_EC",
    url: SITE_URL,
    title: en.products.hero.title,
    description: DESCRIPTION,
    siteName: "AIworks",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AIworks. We build products with AI."
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: en.products.hero.title,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: 'technology',
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <link rel="dns-prefetch" href="https://wa.me" />
      <LocaleSync />
      <SkipLink />
      <StructuredData />
      <SiteHeader />
      <main id="main" className="grow">{children}</main>
      <Footer />
      <ChatLauncher />
    </>
  );
}
