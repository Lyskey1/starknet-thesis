/**
 * The landing (2026-09-08 correction passes): a sectioned page on the site's
 * shared components, replacing the scroll-driven WebGL scene.
 *
 * A Server Component: it reads the data modules (ecosystem, digest with the
 * live Substack feed merged, the two derived fees, the Q-day constant),
 * numbers the sections from one ordered list (the page's only numbering
 * system: kickers 01..04), and hands everything down as props. Order: hero,
 * problems, ticker + signals in one viewport, faq, then the footer's accent
 * panel and the footer. The page regenerates hourly (src/app/page.tsx).
 *
 * The shared stylesheets are the static pages' own files under public/css
 * (th-hero, th-selector, glass-cards), linked here rather than copied;
 * landing.css carries the token bridge and the parity copy of the base type
 * rules those components compose on the static pages.
 */
import { preload } from "react-dom";

import { homeFaq, homeFooter, homeProblems, homeSignals, homeTicker } from "@/data/home";
import { PERISHABLE } from "@/data/perishable";
import { loadDigest } from "@/lib/data/digest";
import { postQuantumAccountFeeStrk, privateTransferFee } from "@/lib/data/derived-fees";
import { landingFeaturedProjects, projectsTracked, voicesTracked } from "@/lib/data/ecosystem";
import { loadLiveSnapshot } from "@/lib/data/live-sources";
import { qdayYear } from "@/lib/data/qday";
import { siteConfig } from "@/lib/site";
import { getFaqStructuredData } from "@/utils/seo/faq-structured-data";
import type { InlineClaims } from "@/utils/inline-copy";

import { Hero } from "./home/hero/hero";
import { PageBackdrop } from "./home/page-backdrop";
import { Problems } from "./home/problems/problems";
import { FaqSection } from "./home/sections/faq-section";
import { SiteFooter } from "./home/sections/site-footer";
import { TickerSignals } from "./home/signals/ticker-signals";

import "./home/landing.css";

/* One font preloaded (2026-12-24; it was six, about 179 KB, competing with
   the hero's own paint): General Sans Light, the face of the hero title and
   its paragraph, the page's largest paint, which the browser would otherwise
   only discover after parsing the stylesheet. Regular and Medium, Archivo
   and IBM Plex Mono still load through their @font-face rules when text
   asks for them (font-display: swap). */
const GENERAL_SANS = ["Light"].map((w) => `/fonts/GeneralSans-${w}.woff2`);

/** The section order; the kicker number is the position, never typed. */
const SECTIONS = ["The three problems", "The ticker", "Signals", "Frequently asked"] as const;
const kicker = (index: number) => `${String(index + 1).padStart(2, "0")} · ${SECTIONS[index]}`;

export const HomeView = async () => {
  GENERAL_SANS.forEach((href) => preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" }));
  const [digest, live] = await Promise.all([loadDigest(), loadLiveSnapshot()]);
  const logos = landingFeaturedProjects().map(({ name, handle, url, src, monogram }) => ({ name, handle, url, src, monogram }));
  const projects = projectsTracked();
  const voices = voicesTracked();
  const year = qdayYear();

  /* One registered-claim table for the whole page: section 01's panels and
     the FAQ answers reference the same keys, so a claim registered once is
     rendered once wherever the copy names it. The Q-day timeline's text is
     the only filled one; its year comes from the constant the quantum page
     counts down from, never typed. */
  const claims: InlineClaims = {
    ...PERISHABLE,
    "qday-timeline": {
      ...PERISHABLE["qday-timeline"],
      text: year ? PERISHABLE["qday-timeline"].text.replace("{QDAY_YEAR}", String(year)) : "",
    },
  };

  return (
    <main className="landing" id="content" tabIndex={-1}>
      {/* The shared component sheets are the static pages' own files under
          public/css, linked (React hoists them into <head>) rather than
          copied into the bundle, so /quantum and the landing read ONE file.
          The mono face they name ("IBM Plex Mono") is the one the root
          layout already self-hosts through next/font under that same
          family name, so no Google Fonts request is made here. */}
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/css/glass-cards.css" precedence="shared" />
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/css/th-hero.css" precedence="shared" />
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/css/th-selector.css" precedence="shared" />
      {/* The landing's Markdown copy for agents (2026-12-04), the same
          discovery link the static pages carry; React hoists it into
          <head>. Written by scripts/build-agent-files.js. */}
      <link rel="alternate" type="text/markdown" href="/index.md" title="Markdown copy of this page" />
      {/* canonical and og:url with the trailing slash (2026-12-24), the form
          the sitemap and the JSON-LD use; Next's metadata API strips it from
          a root URL, so React hoists these two into <head> instead */}
      <link rel="canonical" href={siteConfig.rootUrl} />
      <meta property="og:url" content={siteConfig.rootUrl} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqStructuredData(homeFaq, claims)) }}
      />

      <PageBackdrop />
      <Hero live={live} />
      <Problems
        kicker={kicker(0)}
        copy={homeProblems}
        claims={claims}
        privateTransferFee={privateTransferFee()}
        postQuantumFeeStrk={postQuantumAccountFeeStrk()}
      />
      <TickerSignals
        tickerKicker={kicker(1)}
        ticker={homeTicker}
        claims={claims}
        signalsKicker={kicker(2)}
        signals={homeSignals}
        projectsTracked={projects}
        voicesTracked={voices}
        weeklyRoundups={digest.weeklyRoundups}
        monthlyRecaps={digest.monthlyRecaps}
        researchArticles={digest.researchArticles}
        logos={logos}
        latest={digest.latest}
      />
      <FaqSection copy={homeFaq} kicker={kicker(3)} claims={claims} />
      <SiteFooter copy={homeFooter} />
    </main>
  );
};
