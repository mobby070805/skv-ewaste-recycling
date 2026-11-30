import { cacheLife, cacheTag } from "next/cache";
import type { BlocksContent } from "@strapi/blocks-react-renderer";

/**
 * Reads content from SKV's Strapi CMS (the cms/ folder). STRAPI_URL is the
 * CMS's public address, e.g. https://cms.example.com. The CMS lets the public
 * read published content only, so no token is needed.
 *
 * Every read is cached under the "cms" tag. Strapi calls /api/revalidate when
 * content changes (see cms/src/index.ts), which refreshes the cache, so
 * published edits appear without a redeploy.
 *
 * If STRAPI_URL is missing or the CMS is unreachable, reads return empty
 * results and pages show their empty state instead of failing. Those empty
 * results are only kept for about a minute, so the content comes back soon
 * after the CMS does.
 */

const STRAPI_URL = process.env.STRAPI_URL?.replace(/\/+$/, "") ?? "";

export const CMS_TAG = "cms";

export type CmsImage = {
  url: string;
  alternativeText: string | null;
  width: number;
  height: number;
};

export type ArticleSummary = {
  documentId: string;
  title: string;
  slug: string;
  excerpt: string;
  authorName: string | null;
  publishedAt: string;
  updatedAt: string;
  cover: CmsImage | null;
  category: { name: string; slug: string } | null;
};

export type Article = ArticleSummary & {
  body: BlocksContent;
  seo: { metaTitle: string | null; metaDescription: string | null; shareImage: CmsImage | null } | null;
};

/** The CMS address, for building links to its uploaded files. */
export const cmsBaseUrl = STRAPI_URL;

/** Absolute URL for a file uploaded to the CMS. */
export function mediaUrl(url: string) {
  return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}

/** Local CMS images can't go through the image optimiser, which refuses private addresses. */
export const cmsImagesUnoptimized = /\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(STRAPI_URL);

/** Reads one CMS API path. Returns null if the CMS isn't set up or the request fails. */
export async function get<T>(path: string, query: Record<string, string>): Promise<T | null> {
  if (!STRAPI_URL) return null;
  const url = `${STRAPI_URL}/api${path}?${new URLSearchParams(query)}`;
  try {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) {
      console.error(`[cms] ${res.status} for ${path}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`[cms] request failed for ${path}:`, err);
    return null;
  }
}

const summaryQuery = {
  "fields[0]": "title",
  "fields[1]": "slug",
  "fields[2]": "excerpt",
  "fields[3]": "authorName",
  "fields[4]": "publishedAt",
  "fields[5]": "updatedAt",
  "populate[cover][fields][0]": "url",
  "populate[cover][fields][1]": "alternativeText",
  "populate[cover][fields][2]": "width",
  "populate[cover][fields][3]": "height",
  "populate[category][fields][0]": "name",
  "populate[category][fields][1]": "slug",
};

/** Published articles, newest first. */
export async function getArticles(): Promise<ArticleSummary[]> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: ArticleSummary[] }>("/articles", {
    ...summaryQuery,
    "sort[0]": "publishedAt:desc",
    "pagination[pageSize]": "100",
  });
  if (res) cacheLife("hours");
  else cacheLife("minutes");
  return res?.data ?? [];
}

/** One published article by its web address, or null if there is none. */
export async function getArticle(slug: string): Promise<Article | null> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: Article[] }>("/articles", {
    ...summaryQuery,
    "fields[6]": "body",
    "filters[slug][$eq]": slug,
    "populate[seo][populate][shareImage][fields][0]": "url",
    "populate[seo][populate][shareImage][fields][1]": "width",
    "populate[seo][populate][shareImage][fields][2]": "height",
    "populate[seo][populate][shareImage][fields][3]": "alternativeText",
  });
  const article = res?.data?.[0] ?? null;
  // Missing articles are rechecked often, in case one is published under this address.
  if (article) cacheLife("hours");
  else cacheLife("minutes");
  return article;
}
