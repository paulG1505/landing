import type { Metadata } from "next";
import { Zalando_Sans } from "next/font/google";
import { SITE_URL } from "@/shared/constants/site";
import { pinnedScript } from "@/features/products/lib/pinned";
import { localeScript } from "@/shared/lib/i18n/locale";
import "./globals.css";

const face = Zalando_Sans({ subsets: ["latin"], variable: "--face", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={face.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeScript() + pinnedScript() }} />
      </head>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
