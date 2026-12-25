import type { NextConfig } from "next";

const STATIC_PAGES = ["privacy", "quantum", "btcfi", "strk", "ecosystem", "digest", "about", "answers"];

/* (2026-12-25, owner's call) The site's own Starknet L1 page is retired: the
   L1 story lives on its own site, and every old address of the page answers
   with a permanent redirect to it. Anything on this site that points to
   Starknet L1 uses this address. */
const L1_HISTORY = "https://starknet-l1-history.vercel.app/";
const L1_OLD_PATHS = ["/l1", "/l1.html", "/l1.md"];

/* (2026-12-24) The production alias that Vercel gives every project. It
   served a full second copy of the site; it now answers with a permanent
   redirect to the real domain. Exact host only: preview deployments get
   other names (starknet-thesis-<hash>-<team>.vercel.app,
   starknet-thesis-git-<branch>-<team>.vercel.app) and keep working. */
const VERCEL_ALIAS = "starknet-thesis\\.vercel\\.app";

/* (2026-12-24) Cache lifetimes for the files in public/. Next serves them
   with max-age=0 by default, so every repeat visit revalidated about fifty
   files. None of these names carries a content hash, so only the fonts
   (which never change under one name) are immutable; the rest get a day
   fresh plus a week of stale-while-revalidate. The HTML pages and /data
   stay as they were: always revalidated. */
const DAY_SWR = "public, max-age=86400, stale-while-revalidate=604800";
const YEAR_IMMUTABLE = "public, max-age=31536000, immutable";
const NOINDEX = { key: "X-Robots-Tag", value: "noindex" };

const nextConfig: NextConfig = {
  // Drop the `X-Powered-By: Next.js` response header.
  poweredByHeader: false,

  // The six thesis pages are static HTML served from public/. Clean URLs map
  // onto them; the .html forms redirect so old links keep working.
  async rewrites() {
    // /digest is served by src/app/digest/route.ts (its counts follow the
    // Substack feed hourly); the other five stay plain rewrites.
    return STATIC_PAGES.filter((page) => page !== "digest").map((page) => ({ source: `/${page}`, destination: `/${page}.html` }));
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: VERCEL_ALIAS }],
        destination: "https://starknetthesis.io/:path*",
        permanent: true,
      },
      ...L1_OLD_PATHS.map((source) => ({ source, destination: L1_HISTORY, permanent: true })),
      ...STATIC_PAGES.map((page) => ({ source: `/${page}.html`, destination: `/${page}`, permanent: true })),
    ];
  },
  /* Upper-case paths (/PRIVACY, /Quantum) are sent to the lower-case page by
     src/proxy.ts: Next matches redirects and rewrites case-insensitively, and
     `sensitive: true` is rejected at runtime by 16.2, so the check is code. */

  // No security headers were set anywhere in the repo. Vercel adds HSTS on a
  // custom domain, so this covers the rest. The CSP is frame-ancestors only:
  // a full policy would have to enumerate cdn.jsdelivr.net, cloud.umami.is and
  // fonts.googleapis.com, and getting that wrong silently breaks the page, so
  // it is deliberately scoped to the one directive that cannot.
  async headers() {
    /* The "For AI agents" files (2026-12-04), written into public/ by
       scripts/build-agent-files.js. Each Markdown copy is served as Markdown
       and names its page as canonical, so a search engine treats it as an
       alternate of the page rather than a duplicate. None of these paths
       meets a rewrite or a redirect: those match `/<page>` and
       `/<page>.html` only.
       (2026-12-24) The copies and the data files also say noindex: agents
       still fetch them, but they stay out of search results, where they
       would only duplicate the pages. llms.txt stays indexable. */
    const agentFiles = ["", ...STATIC_PAGES].map((page) => ({
      source: `/${page || "index"}.md`,
      headers: [
        { key: "Content-Type", value: "text/markdown; charset=utf-8" },
        { key: "Link", value: `<https://starknetthesis.io/${page}>; rel="canonical"` },
        NOINDEX,
      ],
    }));
    const cache = (source: string, value: string) => ({ source, headers: [{ key: "Cache-Control", value }] });
    return [
      ...agentFiles,
      { source: "/thesis.json", headers: [{ key: "Content-Type", value: "application/json; charset=utf-8" }, NOINDEX] },
      { source: "/llms.txt", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
      { source: "/data/:path*", headers: [NOINDEX] },
      cache("/fonts/:path*", YEAR_IMMUTABLE),
      /* assets/data holds the committed STRK history series: data, so it
         stays revalidated like /data */
      cache("/assets/:path((?!data/).*)", DAY_SWR),
      cache("/css/:path*", DAY_SWR),
      cache("/js/:path*", DAY_SWR),
      cache("/draco/:path*", DAY_SWR),
      cache("/favicon.ico", DAY_SWR),
      cache("/favicon-:size(16x16|32x32).png", DAY_SWR),
      cache("/apple-icon-180x180.png", DAY_SWR),
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
        ],
      },
    ];
  },

  compiler: {
    // Strip `console.*` from production bundles, keeping error/warn for
    // monitoring. Left on in dev so logs stay available.
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },

  images: {
    // Modern formats, smaller than JPEG/PNG; the browser picks what it supports.
    formats: ["image/avif", "image/webp"],
    // Breakpoints `next/image` uses to build `srcset`. `deviceSizes` covers
    // full-width images (aligned with the adaptive-grid breakpoints + retina);
    // `imageSizes` covers smaller, fixed-width images and icons.
    deviceSizes: [360, 640, 768, 1024, 1280, 1440, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // React Compiler (automatic memoisation) is an opt-in performance win.
  // It requires the `babel-plugin-react-compiler` dev dependency and routes
  // the build through Babel — enable once installed:
  // reactCompiler: true,
};

export default nextConfig;
