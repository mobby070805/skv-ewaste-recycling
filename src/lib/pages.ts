import type { MetadataRoute } from "next";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

/**
 * Every page that is live on this site. This one list drives:
 * - src/proxy.ts: any other URL is 301-redirected to the homepage
 * - src/app/sitemap.ts: what search engines are told about
 * - links that wait for their page, such as the Chennai area and item cards
 *   (lib/chennai.ts): a card links, or an area shows, only once its path is
 *   here or it is a published service page in the CMS (lib/service-pages.ts)
 *
 * When a new page goes live in code, add its path here. Service and landing
 * pages under /chennai/ come from the CMS and don't need adding. The four main
 * service pages are listed too, because the menu and homepage link to them.
 */
export const livePages: { path: string; changeFrequency: ChangeFrequency; priority: number }[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/industries", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/chennai/e-waste-recycling-service", changeFrequency: "monthly", priority: 0.9 },
  { path: "/chennai/corporate-e-waste-recycling-service", changeFrequency: "monthly", priority: 0.9 },
  { path: "/chennai/hard-disk-degaussing-service", changeFrequency: "monthly", priority: 0.9 },
  { path: "/chennai/office-demolition-service", changeFrequency: "monthly", priority: 0.9 },
  // SKV's credentials on one page (lib/certification-pages.ts).
  { path: "/certifications", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms-of-use", changeFrequency: "yearly", priority: 0.2 },
];

/**
 * Pages that are live but kept out of the sitemap (and marked noindex): the
 * thank-you pages a sent lead form goes to.
 */
const unlistedPages = ["/thank-you", "/lp/thank-you"];

const livePaths = new Set([...livePages.map((p) => p.path), ...unlistedPages]);

/**
 * Landing pages for paid ads (/lp/<region>/<service>, lib/landing-pages.ts).
 * Kept out of the sitemap and marked noindex, so they
 * never compete with the service pages in search.
 */
export const adLandingBase = "/lp/";
/** The regions ad pages are written for; each is a folder under /lp/. */
export const adRegions = ["chennai", "tamilnadu"] as const;
export type AdRegion = (typeof adRegions)[number];

/**
 * Sections whose pages come from the CMS: any single path under them is
 * allowed through (e.g. /blog/some-article, /chennai/some-landing-page). A
 * missing page shows the site's not-found page rather than redirecting home.
 */
const cmsSections = ["/blog/", "/chennai/", "/industries/", ...adRegions.map((r) => `${adLandingBase}${r}/`)];

export const isLive = (path: string) =>
  livePaths.has(path) || cmsSections.some((s) => path.startsWith(s) && !path.slice(s.length).includes("/"));
