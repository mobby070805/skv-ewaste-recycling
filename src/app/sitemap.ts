import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/cms";
import { livePages } from "@/lib/pages";
import { getIndustryPageList, getServicePageList, industryPagePath, servicePagePath } from "@/lib/service-pages";
import { site } from "@/lib/site";

/** Lists every live page (lib/pages.ts), every published service page, the industry pages and every published article. Ad landing pages (/lp/) are left out on purpose. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [servicePages, articles] = await Promise.all([getServicePageList(), getArticles()]);
  const edited = new Map(servicePages.map((p) => [servicePagePath(p.slug), p.updatedAt]));

  const pages: MetadataRoute.Sitemap = livePages.map((p) => ({
    url: `${site.url}${p.path}`,
    lastModified: edited.get(p.path) ?? undefined,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
  const listed = new Set(livePages.map((p) => p.path));
  const landing: MetadataRoute.Sitemap = servicePages
    .map((p) => ({ path: servicePagePath(p.slug), updatedAt: p.updatedAt }))
    .filter((p) => !listed.has(p.path))
    .map((p) => ({
      url: `${site.url}${p.path}`,
      lastModified: p.updatedAt ?? undefined,
      changeFrequency: "monthly",
      priority: 0.8,
    }));
  const posts: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${site.url}/blog/${a.slug}`,
    lastModified: a.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const industries: MetadataRoute.Sitemap = getIndustryPageList().map((p) => ({
    url: `${site.url}${industryPagePath(p.slug)}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pages, ...landing, ...industries, ...posts];
}
