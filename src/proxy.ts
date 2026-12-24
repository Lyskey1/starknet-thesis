import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Upper-case page paths (2026-12-24): /PRIVACY, /Quantum and the like used
 * to answer 200 with the page's full content, because Next matches its
 * rewrites case-insensitively. They now redirect (308) to the lower-case
 * path. Next 16.2 rejects `sensitive: true` on rewrites at runtime, so the
 * case check lives here, in code.
 *
 * The matcher only lets through a single path segment that spells one of
 * the nine page names and holds at least one capital letter: static
 * assets, /_next, the data files and every lower-case page never reach this
 * function. The check below repeats the condition, so the redirect stays
 * correct even where a platform matches the pattern without case.
 * `.html` forms are already redirected by next.config.ts, case-insensitively,
 * to the lower-case clean path.
 */
const PAGES = new Set(["privacy", "quantum", "btcfi", "strk", "ecosystem", "digest", "about", "l1", "answers"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lower = pathname.toLowerCase();
  if (lower === pathname || !PAGES.has(lower.replace(/^\/|\/$/g, ""))) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = lower.replace(/\/$/, "");
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    "/:page((?=[^/]*[A-Z])(?:[Pp][Rr][Ii][Vv][Aa][Cc][Yy]|[Qq][Uu][Aa][Nn][Tt][Uu][Mm]|[Bb][Tt][Cc][Ff][Ii]|[Ss][Tt][Rr][Kk]|[Ee][Cc][Oo][Ss][Yy][Ss][Tt][Ee][Mm]|[Dd][Ii][Gg][Ee][Ss][Tt]|[Aa][Bb][Oo][Uu][Tt]|[Ll]1|[Aa][Nn][Ss][Ww][Ee][Rr][Ss]))",
  ],
};
