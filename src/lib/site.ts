/**
 * Site-wide configuration — the single source of truth for SEO.
 *
 * Consumed by the metadata generator, `robots.ts`, `sitemap.ts`, and the
 * JSON-LD structured-data helper. Update the placeholder values per project.
 */
import { publicEnv } from "@/env";

const siteOrigin = publicEnv.NEXT_PUBLIC_SITE_URL ?? "https://starknetthesis.io";

export const siteConfig = {
  /** Short brand name. Used for og:site_name and the Organization and WebSite nodes. */
  name: "Starknet Thesis",
  /** Full landing page title. Also the name of the landing WebPage JSON-LD node. */
  defaultTitle: "Why Starknet? The Thesis on Privacy, Quantum and BTCFi",
  /** The landing's meta description (2026-12-24). Each claim is the page's
   * own: "the only chain that sits in all three" (FAQ 1), "for any token"
   * (FAQ 2), "proofs are hash-based, post-quantum by construction" (section
   * 01, Quantum), "native staking" of BTC (section 01, BTCFi), STRK "captures
   * all of it" (section 02). */
  description: "Starknet is the one chain that sits in all three: private transfers for any token, hash-based post-quantum proofs, and native BTC staking. STRK ties them together.",
  /** The WebSite node's description, byte-identical to the one the six static
   * pages in public/ publish for the same @id (curly apostrophe included). */
  siteDescription: "An independent thesis on Starknet’s three differentiators: private transfers via STRK20, a post-quantum proving system, and Bitcoin staking and DeFi (BTCFi).",
  /**
   * Public origin, no trailing slash. Drives canonical URLs, OG tags, the
   * sitemap, and JSON-LD. Set `NEXT_PUBLIC_SITE_URL` in production.
   */
  url: siteOrigin,
  /**
   * Site root with a trailing slash, matching sitemap.xml and the static
   * pages JSON-LD. Use for the bare `url` fields in JSON-LD. Canonical and
   * og:url are not affected: Next normalises those to the `trailingSlash`
   * setting in next.config, which strips the slash.
   */
  rootUrl: `${siteOrigin}/`,
  /** Default Open Graph / Twitter share image (path under `public/`). */
  ogImage: "/assets/og-default.png",
  twitterHandle: "@Lyskey",
  author: "Lyskey",
  /** Browser theme-color (address bar / PWA). Matches `--void` / the orb backdrop. */
  themeColor: "#0d0d0d",
} as const;
