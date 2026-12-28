import { cacheLife, cacheTag } from "next/cache";
import type { StaticImageData } from "next/image";
import laptopHero from "@/assets/images/blog-laptop-disposal.webp";
import laptopGuide from "../../cms/data/guides/how-to-dispose-old-laptops-safely.json";
import { CMS_TAG, get, getArticles, mediaUrl, type ArticleSummary, type CmsImage } from "@/lib/cms";
import { parseGuideBody, parseParagraphs, type GuideBlock } from "@/lib/guide-markdown";
import { cleanHref } from "@/lib/href";

/**
 * Long-form guides, written in the CMS as "Blog guide" entries and laid out by
 * components/blog/GuideView.tsx (contents list, TL;DR, tables, FAQs, author
 * box). They sit alongside the CMS articles at /blog/<slug>, in the blog list
 * and in the sitemap. Each section's body is Markdown (lib/guide-markdown.ts).
 *
 * cms/data/guides/ holds the guides as they started: the CMS imports them on
 * its first run, and the site falls back to them if the CMS can't be reached.
 *
 * Text in a guide may use **bold** and [link text](/path or https://…).
 */

export type GuideIcon = "laptop" | "pricing" | "erase" | "recycle" | "battery";

export type { GuideBlock };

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
  /** The cover was uploaded to the CMS rather than built in. */
  uploaded?: boolean;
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

/** A guide as the CMS sends it (and as the starting-content files store it). */
type CmsGuide = {
  title: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  publishDate: string;
  updateDate: string;
  cover?: string | null;
  coverImage?: CmsImage | null;
  coverAlt: string;
  tldr: string;
  intro: string;
  sections: { anchor: string; title: string; body: string }[];
  steps: Omit<Guide["steps"], "cta" | "link" | "items"> & {
    items: Guide["steps"]["items"];
    ctaLabel: string;
    ctaHref: string;
    linkLabel: string;
    linkHref: string;
  };
  promo: Omit<Guide["promo"], "cta" | "tiles"> & { tiles: Guide["promo"]["tiles"]; ctaLabel: string; ctaHref: string };
  faq: Guide["faq"];
  author: Guide["author"];
  disclaimer?: string | null;
  related: Guide["related"];
};

/** Built-in covers a guide can pick in the CMS. */
const covers: Record<string, StaticImageData> = { "blog-laptop-disposal": laptopHero };

const fallback = [laptopGuide] as CmsGuide[];

function toGuide(g: CmsGuide): Guide {
  const upload = g.coverImage;
  return {
    slug: g.slug,
    title: g.title,
    metaTitle: g.metaTitle,
    metaDescription: g.metaDescription,
    excerpt: g.excerpt,
    category: g.category,
    readMinutes: g.readMinutes,
    publishedAt: g.publishDate,
    updatedAt: g.updateDate,
    hero: upload
      ? { src: mediaUrl(upload.url), width: upload.width, height: upload.height }
      : (covers[g.cover ?? ""] ?? laptopHero),
    uploaded: Boolean(upload),
    heroAlt: g.coverAlt,
    tldr: g.tldr,
    intro: parseParagraphs(g.intro),
    sections: g.sections.map((s) => ({ id: s.anchor, title: s.title, blocks: parseGuideBody(s.body) })),
    steps: {
      label: g.steps.label,
      title: g.steps.title,
      items: g.steps.items.map(({ icon, title, body }) => ({ icon, title, body })),
      note: g.steps.note,
      cta: { label: g.steps.ctaLabel, href: cleanHref(g.steps.ctaHref) },
      link: { label: g.steps.linkLabel, href: cleanHref(g.steps.linkHref) },
    },
    promo: {
      title: g.promo.title,
      highlight: g.promo.highlight,
      body: g.promo.body,
      tiles: g.promo.tiles.map(({ icon, label }) => ({ icon, label })),
      cta: { label: g.promo.ctaLabel, href: cleanHref(g.promo.ctaHref) },
      note: g.promo.note,
    },
    faq: g.faq.map(({ question, answer }) => ({ question, answer })),
    author: {
      name: g.author.name,
      role: g.author.role,
      bio: g.author.bio,
      moreLabel: g.author.moreLabel,
      moreHref: g.author.moreHref,
    },
    disclaimer: g.disclaimer ?? "",
    related: g.related.map(({ tag, title, body, href }) => ({ tag, title, body, href })),
  };
}

const fullGuide = {
  "populate[coverImage][fields][0]": "url",
  "populate[coverImage][fields][1]": "width",
  "populate[coverImage][fields][2]": "height",
  "populate[sections]": "true",
  "populate[steps][populate][items]": "true",
  "populate[promo][populate][tiles]": "true",
  "populate[faq]": "true",
  "populate[author]": "true",
  "populate[related]": "true",
};

/** One published guide, or null if there is none at this address. */
export async function getGuide(slug: string): Promise<Guide | null> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: CmsGuide[] }>("/guides", { ...fullGuide, "filters[slug][$eq]": slug });
  if (!res) {
    // CMS unreachable: serve the built-in copy and look again soon.
    cacheLife("minutes");
    const local = fallback.find((g) => g.slug === slug);
    return local ? toGuide(local) : null;
  }
  const guide = res.data[0];
  if (guide) cacheLife("hours");
  else cacheLife("minutes");
  return guide ? toGuide(guide) : null;
}

/** All published guides. */
async function getGuides(): Promise<Guide[]> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: CmsGuide[] }>("/guides", { ...fullGuide, "pagination[pageSize]": "100" });
  if (!res) {
    cacheLife("minutes");
    return fallback.map(toGuide);
  }
  cacheLife("hours");
  return res.data.map(toGuide);
}

/** A blog list entry. `local` marks a guide whose cover is a site image rather than a CMS upload. */
export type ListedArticle = ArticleSummary & { local?: boolean };

/** Guides and CMS articles together, newest first. A guide wins if an article has the same address. */
export async function getAllArticles(): Promise<ListedArticle[]> {
  const [fromCms, guides] = await Promise.all([getArticles(), getGuides()]);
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
    local: !g.uploaded,
  }));
  const taken = new Set(own.map((a) => a.slug));
  return [...own, ...fromCms.filter((a) => !taken.has(a.slug))].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** The SKV team byline and bio, shared by guides and CMS articles that carry no named author. */
export const teamAuthor: Guide["author"] = { ...(laptopGuide as CmsGuide).author };
