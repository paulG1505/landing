import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { SITE_URL } from "@/shared/constants/site";
import { dawnPendingScript } from "@/features/hero/lib/dawnPlan";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--face-display",
  display: "swap",
});
const sans = Geist({ subsets: ["latin"], variable: "--face-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--face-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className={`${displayFont.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: dawnPendingScript() }} />
      </head>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
