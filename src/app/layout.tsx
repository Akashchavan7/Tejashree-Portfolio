import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { PROFILE, SITE } from "@/data/profile";
import { getPortrait } from "@/lib/portrait";
import { jsonLd, structuredData } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { Analytics } from "@/components/analytics/Analytics";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { IntroCurtain } from "@/components/layout/IntroCurtain";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

// Two families: Plus Jakarta Sans for headings and the name, Inter for everything else.
const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--ff-display", display: "swap" });

const sans = Inter({ subsets: ["latin"], variable: "--ff-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: SITE.title, template: `%s | ${PROFILE.name}` },
  description: SITE.description,
  keywords: [...SITE.keywords],
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: siteUrl }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "Portfolio",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: PROFILE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_IN",
    firstName: PROFILE.firstName,
    lastName: PROFILE.lastName,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Ownership tokens for Search Console and Bing Webmaster Tools; see .env.example.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#03040d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const data = structuredData(getPortrait()?.src);

  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable}`}
      // Browser extensions add attributes to <html> before React hydrates.
      suppressHydrationWarning
    >
      <body>
        <noscript>
          {/* Entrance animations start hidden; without scripts, show everything. */}
          <style>{`.curtain{display:none}main [style*="opacity"]:not([data-shade]){opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-iris-500 focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <IntroCurtain />
        <MotionProvider>
          <SmoothScroll />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />
        <Analytics />
      </body>
    </html>
  );
}
