import type { StaticImageData } from "next/image";
import laptopHero from "@/assets/images/blog-laptop-disposal.webp";
import laptopGuide from "../../cms/data/articles/how-to-dispose-old-laptops-safely.json";
import { getArticles, type ArticleSummary } from "@/lib/cms";

/**
 * Long-form guides built into the website: each one's copy is a JSON file in
 * cms/data/articles/, laid out by components/blog/GuideView.tsx (contents
 * list, TL;DR, tables, FAQs, author box). They sit alongside the CMS articles
 * at /blog/<slug>, in the blog list and in the sitemap. The CMS Article type
 * has no fields for this layout yet, so guides stay here until it does.
 *
 * Text in a guide may use **bold** and [link text](/path or https://…).
 */

export type GuideIcon = "laptop" | "pricing" | "erase" | "recycle" | "battery";

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; label: string; text: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  /** Where the guide's "how it works" card goes. */
  | { type: "steps" };

export type Guide = {
  slug: string;
  title: string;
  /** The whole search title, brand included; used as is. */
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  publishedAt: string;
  updatedAt: string;
  hero: StaticImageData;
  heroAlt: string;
  tldr: string;
  intro: string[];
  sections: { id: string; title: string; blocks: GuideBlock[] }[];
  steps: {
    label: string;
    title: string;
    items: { icon: GuideIcon; title: string; body: string }[];
    note: string;
    cta: { label: string; href: string };
    link: { label: string; href: string };
  };
  promo: {
    title: string;
    highlight: string;
    body: string;
    tiles: { icon: GuideIcon; label: string }[];
    cta: { label: string; href: string };
    note: string;
  };
  faq: { question: string; answer: string }[];
  author: { name: string; role: string; bio: string; moreLabel: string; moreHref: string };
  disclaimer: string;
  related: { tag: string; title: string; body: string; href: string }[];
};

const guides: Guide[] = [{ ...(laptopGuide as Omit<Guide, "hero">), hero: laptopHero }];

export function getGuide(slug: string): Guide | null {
  return guides.find((g) => g.slug === slug) ?? null;
}

/** A blog list entry. `local` marks a built-in guide, whose cover is a site image rather than a CMS upload. */
export type ListedArticle = ArticleSummary & { local?: boolean };

/** Built-in guides and CMS articles together, newest first. A guide wins if the CMS has the same address. */
export async function getAllArticles(): Promise<ListedArticle[]> {
  const fromCms = await getArticles();
  const own: ListedArticle[] = guides.map((g) => ({
    documentId: `guide-${g.slug}`,
    title: g.title,
    slug: g.slug,
    excerpt: g.excerpt,
    authorName: g.author.name,
    publishedAt: g.publishedAt,
    updatedAt: g.updatedAt,
    cover: { url: g.hero.src, alternativeText: g.heroAlt, width: g.hero.width, height: g.hero.height },
    category: { name: g.category, slug: g.category.toLowerCase() },
    local: true,
  }));
  const taken = new Set(own.map((a) => a.slug));
  return [...own, ...fromCms.filter((a) => !taken.has(a.slug))].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
