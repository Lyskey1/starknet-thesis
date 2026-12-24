import pageDates from "@/generated/page-dates.json";
import type { LiveSnapshot } from "@/lib/data/live-sources";

import { HeroTorus } from "./hero-torus";
import { LiveStats } from "./live-stats";

/**
 * The landing hero, the site's three-zone hero component (2026-09-08).
 *
 * This is quantum's hero, markup class for class: the QHX frame from
 * public/css/th-hero.css (extracted out of quantum.html so the two pages
 * share one sheet), the shared display classes (.hero-eyebrow,
 * .hero-title.vch-title, .hero-subtitle.vch-sub) and the glass CTA tier
 * (.dg-glass), whose static-page rules the landing carries as a parity copy
 * in landing.css. Zones: the editorial column on the container, the particle
 * torus on the right-column stage, and the baseline strip on the shared
 * fixed geometry. Nothing here restyles the component.
 *
 * The strip is three LIVE numbers and one UPDATED stamp (see LiveStats);
 * nothing on it is typed.
 */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-12-24" -> "24 December 2026", the static pages' byline format */
const longDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

/* The byline (2026-12-24): the same "By Lyskey · Updated <date>" line the
   static pages carry under their h1. The date is the landing's date from
   scripts/lib/page-dates.js, written into src/generated/page-dates.json by
   scripts/build-page-meta.js before `next build`, so it is fixed at build
   time and matches the WebPage JSON-LD and the sitemap. */
const updated = pageDates["/"].dateModified;

export const Hero = ({ live }: { live?: LiveSnapshot }) => (
  <section className="hero qhx" id="hero" aria-labelledby="hero-title">
    <div className="qhx-wrap">
      <div className="qhx-scene">
        <HeroTorus />
        <div className="qhx-col">
          <p className="hero-eyebrow">The thesis</p>
          <h1 id="hero-title" className="hero-title vch-title">
            Starknet answers crypto’s <em>three hardest problems.</em>
          </h1>
          <p className="pg-meta">
            By <a href="/about">Lyskey</a> <span aria-hidden="true">·</span> Updated{" "}
            <time dateTime={updated}>{longDay(updated)}</time>
          </p>
          <p className="hero-subtitle vch-sub">
            Real onchain privacy, post-quantum proofs by design, and Bitcoin turned into productive
            capital. Three forces converging on a single chain, with STRK capturing the value at every
            turn.
          </p>
          <div className="qhx-ctas">
            <a className="qhx-cta dg-glass dg-glass--primary" href="/privacy">
              Read the thesis
            </a>
            <a className="qhx-cta dg-glass" href="/strk">
              Why STRK
            </a>
          </div>
        </div>
      </div>
      <div className="qhx-strip">
        <LiveStats initial={live} />
        <p className="qhx-turn is-accent">Privacy. Quantum. BTCFi.</p>
      </div>
    </div>
  </section>
);
