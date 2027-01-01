import { cacheLife, cacheTag } from "next/cache";
import industryData from "../../cms/data/industry-pages.json";
import startingPages from "../../cms/data/service-pages.json";
import { CMS_TAG, get, type CmsImage } from "@/lib/cms";
import { pageDesigns } from "@/lib/page-designs";
import { livePages } from "@/lib/pages";
import type { HeroPhoto, IconKey, PageFeature, PillarContent } from "@/lib/pillar";

/**
 * Service and landing pages, written in the CMS as "Service page" entries
 * and published at /chennai/<slug>.
 *
 * cms/data/service-pages.json is the content the four service pages started
 * with. The CMS imports it on its first run, and the site falls back to it
 * if the CMS can't be reached, so the main service pages never go down with
 * the CMS. Edit pages in the CMS, not in that file.
 */

export const servicePageBase = "/chennai/";
export const servicePagePath = (slug: string) => `${servicePageBase}${slug}`;

/**
 * Industry pages (e.g. e-waste disposal for banks), at /industries/<slug>.
 * Built like a service page but written in the CMS as separate "Industry page"
 * entries, so they never appear under /chennai/. cms/data/industry-pages.json
 * is the content they started with, and the site falls back to it if the CMS
 * can't be reached.
 */
export const industryPageBase = "/industries/";
export const industryPagePath = (slug: string) => `${industryPageBase}${slug}`;

type Card = { icon: IconKey; title: string; body: string };

/** A service page as the CMS sends it (and as the starting-content file stores it). */
export type CmsServicePage = {
  title: string;
  slug: string;
  metaTitle?: string | null;
  metaDescription: string;
  shareImage?: CmsImage | null;
  breadcrumb: string;
  eyebrow: string;
  heroPoints: { text: string }[];
  primaryCta: string;
  whatsappText: string;
  trustNotes: { text: string }[];
  hero: {
    photo: HeroPhoto;
    image?: CmsImage | null;
    imageAlt: string;
    pill: string;
    badge: { icon: IconKey; title: string; subtitle: string };
    note: { icon: IconKey; title: string; subtitle: string };
  };
  why: { title: string; intro: string; reasons: Card[] };
  steps: { title: string; intro: string; items: { title: string; body: string; linkLabel: string; linkHref: string }[] };
  offer: { title: string; intro: string; items: (Card & { pagePath?: string | null })[] };
  services?: { title: string; intro: string; items: (Card & { pagePath?: string | null })[] } | null;
  industries?: {
    title: string;
    intro: string;
    items: (Card & { pagePath?: string | null })[];
    crossLinkLead?: string | null;
    crossLinkLabel?: string | null;
    crossLinkHref?: string | null;
  } | null;
  certifications?: {
    title: string;
    intro: string;
    tnpcbNote: string;
    iso14001Note: string;
    iso9001Note: string;
    r2Note: string;
  } | null;
  branches?: { title: string; intro: string } | null;
  findUsTitle?: string | null;
  linkOtherPages?: boolean | null;
  features?: { layout: PageFeature["layout"]; title: string; intro?: string | null; body?: string | null; points?: { title: string; icon?: string | null; body?: string | null }[] | null }[] | null;
  faq: { title: string; items: { question: string; answer: string }[] };
  quote: { title: string; intro: string };
};

const fallback = startingPages as CmsServicePage[];

const builtIn = (slug: string) => fallback.find((p) => p.slug === slug);

const toKey = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * Planned page addresses that were renamed in the client's page plan (29 Nov
 * 2026). A card in the CMS that still points at the old address links to the
 * new page instead.
 */
const renamedPaths: Record<string, string> = {
  "/chennai/computer-scrap": "/chennai/computer-scrap-buyers",
  "/chennai/laptop-scrap": "/chennai/laptop-scrap-buyers",
  "/chennai/mobile-tablet-scrap": "/chennai/mobile-scrap-buyers",
  "/chennai/washing-machine-appliance-recycling": "/chennai/home-appliance-scrap-buyers",
  "/chennai/printer-recycling": "/chennai/printer-scrap-buyers",
  "/chennai/electrical-waste-cable-recycling": "/chennai/electrical-waste-recycling",
  "/chennai/pcb-component-recycling": "/chennai/pcb-scrap-buyers",
  "/chennai/it-asset-recovery": "/chennai/it-asset-disposition",
  "/chennai/infrastructure-disposal": "/chennai/server-networking-recycling",
};
const currentPath = (p: string | null | undefined) => (p ? (renamedPaths[p] ?? p) : null);

const cards = (b: CmsServicePage["offer"]) => ({
  title: b.title,
  intro: b.intro,
  items: b.items.map((o, n) => ({
    key: `${n}-${toKey(o.title)}`,
    icon: o.icon,
    title: o.title,
    body: o.body,
    path: currentPath(o.pagePath),
  })),
});

export function toPillar(p: CmsServicePage, base = servicePageBase, schema: PillarContent["schema"] = "service"): PillarContent {
  const i = p.industries;
  return {
    path: `${base}${p.slug}`,
    schema,
    metaTitle: p.metaTitle || null,
    description: p.metaDescription,
    shareImage: p.shareImage ?? null,
    breadcrumb: p.breadcrumb,
    eyebrow: p.eyebrow,
    h1: p.title,
    heroPoints: p.heroPoints.map((x) => x.text),
    primaryCta: p.primaryCta,
    whatsappText: p.whatsappText,
    trustNotes: p.trustNotes.map((x) => x.text),
    visual: {
      photo: p.hero.photo,
      image: p.hero.image ?? null,
      alt: p.hero.imageAlt,
      pill: p.hero.pill,
      badge: { icon: p.hero.badge.icon, title: p.hero.badge.title, sub: p.hero.badge.subtitle },
      note: { icon: p.hero.note.icon, title: p.hero.note.title, sub: p.hero.note.subtitle },
    },
    why: { title: p.why.title, intro: p.why.intro, reasons: p.why.reasons.map(({ icon, title, body }) => ({ icon, title, body })) },
    steps: {
      title: p.steps.title,
      intro: p.steps.intro,
      items: p.steps.items.map((s) => ({ title: s.title, body: s.body, link: { label: s.linkLabel, href: s.linkHref } })),
    },
    offer: cards(p.offer),
    services: p.services?.items?.length ? cards(p.services) : null,
    industries: i ? {
      title: i.title,
      intro: i.intro,
      items: i.items.map((x) => ({ key: x.icon, title: x.title, body: x.body, path: currentPath(x.pagePath) })),
      crossLink:
        i.crossLinkLead && i.crossLinkLabel && i.crossLinkHref
          ? { lead: i.crossLinkLead, label: i.crossLinkLabel, href: currentPath(i.crossLinkHref) ?? i.crossLinkHref }
          : null,
    } : null,
    certifications: p.certifications ? {
      title: p.certifications.title,
      intro: p.certifications.intro,
      notes: {
        tnpcb: p.certifications.tnpcbNote,
        iso14001: p.certifications.iso14001Note,
        iso9001: p.certifications.iso9001Note,
        r2: p.certifications.r2Note,
      },
    } : null,
    branches: p.branches ? { title: p.branches.title, intro: p.branches.intro } : null,
    findUsTitle: p.findUsTitle || null,
    linkOtherPages: p.linkOtherPages ?? true,
    design: pageDesigns(p.slug),
    features: (p.features ?? []).map((f) => ({
      layout: f.layout,
      title: f.title,
      intro: f.intro ?? "",
      body: f.body ?? "",
      points: (f.points ?? []).map((x) => ({
        title: x.title,
        body: x.body ?? "",
        icon: x.icon ?? null,
      })),
    })),
    faq: { title: p.faq.title, items: p.faq.items.map((f) => ({ q: f.question, a: f.answer })) },
    quote: { title: p.quote.title, body: p.quote.intro },
  };
}

const image = (key: string) => ({
  [`${key}[fields][0]`]: "url",
  [`${key}[fields][1]`]: "alternativeText",
  [`${key}[fields][2]`]: "width",
  [`${key}[fields][3]`]: "height",
});

/** Everything a page needs, including the fields inside each section. */
const fullPage = {
  "populate[heroPoints]": "true",
  "populate[trustNotes]": "true",
  "populate[hero][populate][badge]": "true",
  "populate[hero][populate][note]": "true",
  ...image("populate[hero][populate][image]"),
  ...image("populate[shareImage]"),
  "populate[why][populate][reasons]": "true",
  "populate[steps][populate][items]": "true",
  "populate[offer][populate][items]": "true",
  "populate[services][populate][items]": "true",
  "populate[industries][populate][items]": "true",
  "populate[certifications]": "true",
  "populate[branches]": "true",
  "populate[features][populate][points]": "true",
  "populate[faq][populate][items]": "true",
  "populate[quote]": "true",
};

/** One published service page by its slug, or null if there is none. */
export async function getServicePage(slug: string): Promise<PillarContent | null> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: CmsServicePage[] }>("/service-pages", { ...fullPage, "filters[slug][$eq]": slug });
  if (!res) {
    // CMS unreachable: serve the built-in copy and look again soon.
    cacheLife("minutes");
    const local = builtIn(slug);
    return local ? toPillar(local) : null;
  }
  const page = res.data[0];
  if (page) cacheLife("hours");
  // Missing pages are rechecked often, in case one is published under this address.
  else cacheLife("minutes");
  return page ? toPillar(page) : null;
}

type ListedPage = { slug: string; breadcrumb: string; updatedAt: string | null };

/** Slugs, short names and last-edit times of all published service pages. */
export async function getServicePageList(): Promise<ListedPage[]> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: { slug: string; breadcrumb: string; updatedAt: string }[] }>("/service-pages", {
    "fields[0]": "slug",
    "fields[1]": "updatedAt",
    "fields[2]": "breadcrumb",
    "pagination[pageSize]": "200",
  });
  if (!res) {
    cacheLife("minutes");
    return fallback.map((p) => ({ slug: p.slug, breadcrumb: p.breadcrumb, updatedAt: null }));
  }
  cacheLife("hours");
  return res.data.map((p) => ({ slug: p.slug, breadcrumb: p.breadcrumb, updatedAt: p.updatedAt }));
}

const industryFallback = industryData as CmsServicePage[];

/** One published industry page by its slug, or null if there is none. */
export async function getIndustryPage(slug: string): Promise<PillarContent | null> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: CmsServicePage[] }>("/industry-pages", { ...fullPage, "filters[slug][$eq]": slug });
  if (!res) {
    // CMS unreachable: serve the built-in copy and look again soon.
    cacheLife("minutes");
    const local = industryFallback.find((p) => p.slug === slug);
    return local ? toPillar(local, industryPageBase) : null;
  }
  const page = res.data[0];
  if (page) cacheLife("hours");
  else cacheLife("minutes");
  return page ? toPillar(page, industryPageBase) : null;
}

/** Slugs, short names and last-edit times of all published industry pages. */
export async function getIndustryPageList(): Promise<ListedPage[]> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: { slug: string; breadcrumb: string; updatedAt: string }[] }>("/industry-pages", {
    "fields[0]": "slug",
    "fields[1]": "updatedAt",
    "fields[2]": "breadcrumb",
    "pagination[pageSize]": "200",
  });
  if (!res) {
    cacheLife("minutes");
    return industryFallback.map((p) => ({ slug: p.slug, breadcrumb: p.breadcrumb, updatedAt: null }));
  }
  cacheLife("hours");
  return res.data.map((p) => ({ slug: p.slug, breadcrumb: p.breadcrumb, updatedAt: p.updatedAt }));
}

/** The short name of every published service and industry page, by its path. */
export async function getPageNames(): Promise<ReadonlyMap<string, string>> {
  const [pages, industries] = await Promise.all([getServicePageList(), getIndustryPageList()]);
  return new Map([
    ...pages.map((p) => [servicePagePath(p.slug), p.breadcrumb] as const),
    ...industries.map((p) => [industryPagePath(p.slug), p.breadcrumb] as const),
  ]);
}

/**
 * Every live path: the site's fixed pages (lib/pages.ts) plus the published
 * service pages. Links that wait for their page, such as area chips and
 * "View details" on a card, check this.
 */
export async function getLivePaths(): Promise<ReadonlySet<string>> {
  const [pages, industries] = await Promise.all([getServicePageList(), getIndustryPageList()]);
  return new Set([
    ...livePages.map((p) => p.path),
    ...pages.map((p) => servicePagePath(p.slug)),
    ...industries.map((p) => industryPagePath(p.slug)),
  ]);
}
