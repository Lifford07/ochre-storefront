import type { Metadata } from "next";
import { Azeret_Mono, Bodoni_Moda, Inter } from "next/font/google";
import { GalleryScroll } from "@/components/gallery/gallery-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { organisationJsonLd, websiteJsonLd } from "@/lib/structured-data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const serif = Bodoni_Moda({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-bodoni",
});

const mono = Azeret_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-azeret",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Pages carry their own "— OCHRÉ" suffix, so the template stays as-is.
    default: SITE_NAME,
    template: "%s",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_GB",
    url: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${serif.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[var(--porcelain)] text-[var(--ink)]">
        <JsonLd data={[organisationJsonLd(), websiteJsonLd()]} />
        <GalleryScroll />
        {children}
      </body>
    </html>
  );
}
