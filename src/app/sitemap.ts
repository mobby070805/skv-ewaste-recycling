import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/guides";
import { livePages } from "@/lib/pages";
import { getIndustryPageList, getServicePageList, industryPagePath, servicePagePath } from "@/lib/service-pages";
import { site } from "@/lib/site";

/** Lists every live page (lib/pages.ts), every published service page, the industry pages and every published article and built-in guide. Ad landing pages (/lp/) are left out on purpose. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [servicePages, industryPages, articles] = await Promise.all([getServicePageList(), getIndustryPageList(), getAllArticles()]);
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
  const industries: MetadataRoute.Sitemap = industryPages.map((p) => ({
    url: `${site.url}${industryPagePath(p.slug)}`,
    lastModified: p.updatedAt ?? undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const posts: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${site.url}/blog/${a.slug}`,
    lastModified: a.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...landing, ...industries, ...posts];
}
