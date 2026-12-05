import type { Metadata } from "next";
import { Azeret_Mono, Cinzel, Cormorant_Garamond, EB_Garamond } from "next/font/google";
import { GalleryScroll } from "@/components/gallery/gallery-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { organisationJsonLd, websiteJsonLd } from "@/lib/structured-data";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = EB_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "optional",
  preload: false,
});

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "optional",
  preload: true,
});

const mark = Cinzel({
  subsets: ["latin", "latin-ext"],
  weight: ["500"],
  variable: "--font-cinzel",
  display: "optional",
  preload: true,
});

const mono = Azeret_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-azeret",
  display: "optional",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Pages carry their own "— OCHRÉ" suffix, so the template stays as-is.
    default: SITE_NAME,
    template: "%s",
  },
  description:
    "Bring an image or an idea. OCHRÉ makes one physical object to order, numbered, with a certificate and a provenance passport.",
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
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${serif.variable} ${mark.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[var(--porcelain)] text-[var(--ink)]">
        <JsonLd data={[organisationJsonLd(), websiteJsonLd()]} />
        <GalleryScroll />
        {children}
      </body>
    </html>
  );
}
