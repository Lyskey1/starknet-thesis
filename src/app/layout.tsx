import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Mulish, Onest } from "next/font/google";

import {
  generateMetadata,
  generateViewport,
} from "@/utils/seo/generate-page-metadata";
import { getSiteStructuredData } from "@/utils/seo/structured-data";

import { AdaptiveGrid } from "@/components/common/grid";
import { ReducedMotion } from "@/components/common/reduced-motion";
import { SiteHeader } from "@/components/common/site-header";
import { ScrollLayout } from "@/layouts/scroll-layout";

import "@/app/globals.css";

/* Not preloaded (2026-11-20): no text on the landing or the 404 page resolves
   to Onest (or Mulish, below), so a preload fetched each for nothing. The
   faces stay declared: anything that does ask for one still gets it. */
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

/* General Sans is declared ONCE, in globals.css, under the family name the
   shared sheets use ("General Sans", files in public/fonts). It used to be
   declared here a second time through next/font/local as "generalSans", so
   the same three files were downloaded twice under two names. */

/** Nav wordmark face (2026-09-05 nav typography pass): Archivo with the
 * width axis, so the header can set it Expanded 500 like the static pages,
 * which load the same axis range from Google Fonts. */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  // not preloaded (2026-12-24): only the hero's General Sans Light is (src/views/home.tsx)
  preload: false,
});

/** Nav link + Subscribe face: the mono uppercase eyebrow grammar the static
 * pages already run (IBM Plex Mono). */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  // not preloaded (2026-12-24): only the hero's General Sans Light is (src/views/home.tsx)
  preload: false,
});

/** Hero eyebrow / tag + stat face, per the Figma. */
const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
  preload: false,
});

/* No canonical or og:url at the layout level (2026-12-24): Next prints the
   root URL without its trailing slash ("https://starknetthesis.io"), while the
   sitemap, the JSON-LD and index.md's Link header all say
   "https://starknetthesis.io/". The landing writes both tags itself
   (src/views/home.tsx), and the 404 page now declares none. */
export const metadata: Metadata = generateMetadata({ url: null });
export const viewport: Viewport = generateViewport();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${onest.variable} ${mulish.variable} ${archivo.variable} ${plexMono.variable}`}
      >
        <script defer src="https://cloud.umami.is/script.js" data-website-id="45f11859-9fc2-49ae-a59e-4826e0f1e174" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getSiteStructuredData()),
          }}
        />
        <a href="#content" className="skip-link">Skip to content</a>
        <ScrollLayout>
          <AdaptiveGrid />
          <ReducedMotion />
          {/* Fixed site-wide chrome — sits above every section. */}
          <SiteHeader />
          {children}
        </ScrollLayout>
      </body>
    </html>
  );
}
