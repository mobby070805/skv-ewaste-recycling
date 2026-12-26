import { NextResponse } from "next/server";
import type { NextFetchEvent, NextRequest } from "next/server";
import { classifyBot, reportBotVisit } from "@/lib/bot-visits";
import { isMissingCmsPage } from "@/lib/cms-slugs";
import { isLive } from "@/lib/pages";

/**
 * Old-site redirects.
 *
 * The domain previously hosted SKV's old website (/about/, /services/,
 * service pages, uploads, etc.). Any URL that isn't a page on this site is
 * permanently (301) redirected to the homepage in a single hop, so old links
 * and search results land somewhere useful and pass their ranking to "/".
 *
 * When you add a new page, add its path to livePages in lib/pages.ts or it
 * will redirect home.
 */

/** The bare domain answers too; send it to the www address in one hop, path and all. */
const bareHost = "skvewasterecycling.com";
const wwwOrigin = "https://www.skvewasterecycling.com";

/**
 * Old-site pages that have a matching page here, so the ranking they earned goes
 * to that page rather than the homepage. Paths without the trailing slash.
 */
const oldPages: Record<string, string> = {
  "/ewaste-recycling": "/chennai/e-waste-recycling-service",
  // Added 19 Dec 2026: old URLs that still showed in Search Console.
  "/e-waste-recyclin": "/chennai/e-waste-recycling-service",
  "/contact-us": "/contact",
  "/it-office-demolition-services": "/chennai/office-demolition-service",
  "/drive-destruction-services": "/chennai/hard-disk-shredding",
  "/drive-degaussing-services": "/chennai/hard-disk-degaussing-service",
  // The Ambattur page's first address (live a few minutes on 19 Dec 2026).
  "/chennai/e-waste-recycling-ambattur": "/chennai/e-waste-recycling-in-ambattur",
  "/chennai/e-waste-recycling-tambaram": "/chennai/e-waste-recycling-in-tambaram",
  "/chennai/e-waste-recycling-adyar": "/chennai/e-waste-recycling-in-adyar",
  "/chennai/e-waste-recycling-perungudi": "/chennai/e-waste-recycling-in-perungudi",
  "/chennai/e-waste-recycling-poonamallee": "/chennai/e-waste-recycling-in-poonamallee",
  "/chennai/e-waste-recycling-sriperumbudur": "/chennai/e-waste-recycling-in-sriperumbudur",
  // Blog guides are no longer aimed at one city (26 Dec 2026).
  "/blog/where-to-recycle-batteries-chennai": "/blog/where-to-recycle-batteries",
  "/blog/where-to-recycle-old-electronics-chennai": "/blog/where-to-recycle-old-electronics",
};

/**
 * A missing CMS page is rewritten here. No route matches this path, so
 * Next.js renders app/not-found.tsx with a real 404 status.
 */
const notFoundPath = "/404";

export async function proxy(request: NextRequest, event: NextFetchEvent) {
  const response = await route(request);
  countBot(request, response, event);
  return response;
}

/**
 * Counts page requests from AI assistants, search engines and other bots
 * (lib/bot-visits.ts). Only full page loads (GET, not Next.js prefetches) are
 * counted, and the report is sent after the response, so pages aren't slowed.
 */
function countBot(request: NextRequest, response: Response, event: NextFetchEvent) {
  if (request.method !== "GET" || request.headers.has("rsc") || request.headers.has("next-router-prefetch")) return;
  const path = request.nextUrl.pathname;
  const bot = classifyBot(request.headers.get("user-agent") ?? "", path);
  if (!bot) return;
  const outcome = response.status >= 300 && response.status < 400 ? "redirect" : "page";
  event.waitUntil(reportBotVisit({ ...bot, path, outcome }));
}

async function route(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const path =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.replace(/\/+$/, "")
      : pathname;
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const bare = host === bareHost;

  // The SEO plan writes blog addresses as /blogs/<slug>; the blog lives at /blog.
  const blogs = /^\/blogs(\/[^/]+)?$/i.exec(path);
  const moved = oldPages[path.toLowerCase()] ?? (blogs ? `/blog${blogs[1] ?? ""}` : undefined);
  if (moved) return NextResponse.redirect(new URL(moved, bare ? wwwOrigin : request.url), 301);

  if (bare) {
    // A page that isn't here goes straight to the www homepage, as it would on www.
    const target = isLive(path) ? path + request.nextUrl.search : "/";
    return NextResponse.redirect(new URL(target, wwwOrigin), 301);
  }

  if (isLive(path)) {
    // Real page: normalise a trailing slash ourselves, since the built-in
    // trailing-slash redirect is disabled (skipTrailingSlashRedirect) so old
    // URLs like /about/ don't take two hops to reach the homepage.
    if (path !== pathname) {
      // Built from a plain URL: NextURL.clone() would re-add the slash.
      const url = new URL(path + request.nextUrl.search, request.url);
      return NextResponse.redirect(url, 308);
    }
    // A blog, Chennai or industry address with no page in the CMS: a real 404 (lib/cms-slugs.ts).
    if (await isMissingCmsPage(path)) return NextResponse.rewrite(new URL(notFoundPath, request.url));
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL("/", request.url), 301);
}

export const config = {
  matcher: [
    // Everything except Next.js internals, the leads and CMS-refresh APIs and this site's own static files.
    "/((?!_next/|api/leads$|api/revalidate$|robots\\.txt$|sitemap\\.xml$|icon\\.png$|og-image\\.jpg$).*)",
  ],
};
