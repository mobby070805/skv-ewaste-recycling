import { Fragment, createElement, type ReactNode } from "react";
import { cacheLife, cacheTag } from "next/cache";
import about from "../../cms/data/pages/about.json";
import contact from "../../cms/data/pages/contact.json";
import home from "../../cms/data/pages/home.json";
import privacy from "../../cms/data/pages/privacy-policy.json";
import services from "../../cms/data/pages/services.json";
import terms from "../../cms/data/pages/terms-of-use.json";
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import { CMS_TAG, get } from "@/lib/cms";

/**
 * The words on the main pages (home, about, contact, services, legal pages),
 * written in the CMS as "Page" entries, section by section. Each section has a
 * fixed key that says where it appears (e.g. "home.hero"); its layout stays in
 * code. cms/data/pages/<slug>.json is each page's starting copy: the CMS
 * imports it, and the site falls back to it, section by section, if the CMS
 * can't be reached or a section is missing there.
 */

export type Item = { title: string; body: string; label: string; value: string; link: string };

export type Section = {
  key: string;
  eyebrow: string;
  heading: string;
  /** The part of the heading shown in green, after the rest. */
  highlight: string;
  intro: string;
  body: string;
  items: Item[];
  button: string;
  buttonLink: string;
  secondary: string;
  secondaryLink: string;
};

export type PageContent = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  sections: Record<string, Section>;
  /** Rich text (the legal pages), with {placeholders} for company details. */
  content: BlocksContent;
  /** e.g. "30 November 2026" */
  lastUpdated: string;
};

type CmsItem = Partial<Record<"title" | "body" | "label" | "value" | "link", string | null>>;
type CmsSection = {
  key: string;
  eyebrow?: string | null;
  heading?: string | null;
  headingHighlight?: string | null;
  intro?: string | null;
  body?: string | null;
  items?: CmsItem[] | null;
  buttonLabel?: string | null;
  buttonLink?: string | null;
  secondaryLabel?: string | null;
  secondaryLink?: string | null;
};
type CmsPage = {
  slug: string;
  title: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  sections?: CmsSection[] | null;
  content?: BlocksContent | null;
  lastUpdated?: string | null;
};

const starting: Record<string, CmsPage> = {
  home,
  about,
  contact,
  services,
  "privacy-policy": privacy,
  "terms-of-use": terms,
} as Record<string, CmsPage>;

export type PageSlug = keyof typeof starting;

const toSection = (s: CmsSection): Section => ({
  key: s.key,
  eyebrow: s.eyebrow ?? "",
  heading: s.heading ?? "",
  highlight: s.headingHighlight ?? "",
  intro: s.intro ?? "",
  body: s.body ?? "",
  items: (s.items ?? []).map((i) => ({
    title: i.title ?? "",
    body: i.body ?? "",
    label: i.label ?? "",
    value: i.value ?? "",
    link: i.link ?? "",
  })),
  button: s.buttonLabel ?? "",
  buttonLink: s.buttonLink ?? "",
  secondary: s.secondaryLabel ?? "",
  secondaryLink: s.secondaryLink ?? "",
});

function toPage(p: CmsPage, fallback: CmsPage): PageContent {
  const sections: Record<string, Section> = {};
  // Built-in sections first, so a section deleted in the CMS still shows its starting copy.
  for (const s of fallback.sections ?? []) sections[s.key] = toSection(s);
  for (const s of p.sections ?? []) sections[s.key] = toSection(s);
  return {
    slug: p.slug,
    title: p.title,
    metaTitle: p.metaTitle || fallback.metaTitle || p.title,
    metaDescription: p.metaDescription || fallback.metaDescription || "",
    sections,
    content: p.content?.length ? p.content : (fallback.content ?? []),
    lastUpdated: p.lastUpdated || fallback.lastUpdated || "",
  };
}

/**
 * Pages whose new edition went live with the website before the CMS was redeployed: while the CMS
 * still holds the edition with this "last updated" date, the starting-content file is shown instead.
 * The CMS takes over again as soon as its date changes; remove the entry then.
 */
const outdatedInCms: Partial<Record<PageSlug, string>> = { "privacy-policy": "30 November 2026" };

/** One main page's content from the CMS (cached; refreshed when the CMS reports an edit). */
export async function getPageContent(slug: PageSlug): Promise<PageContent> {
  "use cache";
  cacheTag(CMS_TAG);
  const fallback = starting[slug];
  const res = await get<{ data: CmsPage[] }>("/pages", {
    "filters[slug][$eq]": slug,
    "populate[sections][populate][items]": "true",
  });
  const page = res?.data?.[0];
  if (!page) {
    cacheLife("minutes");
    return toPage(fallback, fallback);
  }
  cacheLife("hours");
  if (page.lastUpdated && page.lastUpdated === outdatedInCms[slug]) return toPage(fallback, fallback);
  return toPage(page, fallback);
}

const empty: Section = {
  key: "",
  eyebrow: "",
  heading: "",
  highlight: "",
  intro: "",
  body: "",
  items: [],
  button: "",
  buttonLink: "",
  secondary: "",
  secondaryLink: "",
};

/** One section of a main page, e.g. getSection("home", "home.hero"). */
export async function getSection(slug: PageSlug, key: string): Promise<Section> {
  return (await getPageContent(slug)).sections[key] ?? { ...empty, key };
}

/**
 * A page's search title and description from the CMS: `page` is the short name
 * ("About Us"), `title` the full title ("About Us | SKV E-Waste Recycling Pvt. Ltd.").
 */
export async function getPageMeta(slug: PageSlug) {
  const { fullTitle } = await import("@/lib/seo");
  const c = await getPageContent(slug);
  return { page: c.metaTitle, title: fullTitle(c.metaTitle), description: c.metaDescription };
}

/** Text split into paragraphs at blank lines. */
export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

/** Text with its line breaks kept: each new line in the CMS becomes a <br />. */
export function withBreaks(text: string): ReactNode {
  const lines = text.split(/\r?\n/);
  return lines.map((line, i) =>
    createElement(Fragment, { key: i }, i > 0 ? createElement("br") : null, line),
  );
}
