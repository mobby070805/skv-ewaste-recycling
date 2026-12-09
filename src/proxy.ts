import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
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

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  if (host === bareHost) {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    // A page that isn't here goes straight to the www homepage, as it would on www.
    const target = isLive(path) ? path + request.nextUrl.search : "/";
    return NextResponse.redirect(new URL(target, wwwOrigin), 301);
  }
  const path =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.replace(/\/+$/, "")
      : pathname;

  if (isLive(path)) {
    // Real page: normalise a trailing slash ourselves, since the built-in
    // trailing-slash redirect is disabled (skipTrailingSlashRedirect) so old
    // URLs like /about/ don't take two hops to reach the homepage.
    if (path !== pathname) {
      // Built from a plain URL: NextURL.clone() would re-add the slash.
      const url = new URL(path + request.nextUrl.search, request.url);
      return NextResponse.redirect(url, 308);
    }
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
