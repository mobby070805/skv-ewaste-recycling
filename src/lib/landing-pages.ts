import { cacheLife, cacheTag } from "next/cache";
import type { StaticImageData } from "next/image";
import startingPages from "../../cms/data/ad-pages.json";
import { CMS_TAG, get, mediaUrl, type CmsImage } from "@/lib/cms";
import { adLandingBase, type AdRegion } from "@/lib/pages";
import ewasteToCash from "@/assets/images/lp-ewaste-to-cash.webp";
import corporateBanner from "@/assets/images/lp-corporate-ewaste.webp";
import degaussBanner from "@/assets/images/lp-hdd-degaussing.webp";
import demolitionBanner from "@/assets/images/lp-office-demolition.webp";
import tnCorporateBanner from "@/assets/images/lp-tn-corporate-ewaste.webp";
import tnDegaussBanner from "@/assets/images/lp-tn-hdd-degaussing.webp";
import tnDemolitionBanner from "@/assets/images/lp-tn-office-demolition.webp";
import warehouse from "@/assets/images/gallery-collection.webp";
import serverRacks from "@/assets/images/handle-servers.webp";
import openDrive from "@/assets/images/data-hdd-open.webp";
import emptyOffice from "@/assets/images/service-office.webp";
import itPark from "@/assets/images/ind-itpark.webp";
import hddDark from "@/assets/images/data-hdd-dark.webp";
import officeClearance from "@/assets/images/card-office-clearance.webp";

/** Hero art sets: office IT (corporate e-waste), drives and a degausser, or office furniture and fit-out (demolition). */
export type HeroArt = "devices" | "degaussing" | "demolition";

/** Built-in pictures an ad page can pick in the CMS (the Ad page "picture" choices). */
const pictures: Record<string, StaticImageData> = {
  "lp-ewaste-to-cash": ewasteToCash,
  "lp-corporate-ewaste": corporateBanner,
  "lp-hdd-degaussing": degaussBanner,
  "lp-office-demolition": demolitionBanner,
  "lp-tn-corporate-ewaste": tnCorporateBanner,
  "lp-tn-hdd-degaussing": tnDegaussBanner,
  "lp-tn-office-demolition": tnDemolitionBanner,
  "gallery-collection": warehouse,
  "handle-servers": serverRacks,
  "data-hdd-open": openDrive,
  "service-office": emptyOffice,
  "ind-itpark": itPark,
  "data-hdd-dark": hddDark,
  "card-office-clearance": officeClearance,
};

/**
 * Landing pages for paid ads, at /lp/<region>/<slug> (adLandingBase in
 * lib/pages.ts). One focused page per main service: no menu, no links away,
 * one form and call / WhatsApp buttons. Kept out of the sitemap and marked
 * noindex, so they never compete with the service pages in search.
 *
 * Certification marks and the key figures are shown as on the homepage's
 * phone layout (the client approved them for these pages); no Google or
 * Justdial logos.
 *
 * The e-waste page's hero image (old IT equipment traded for cash) was
 * supplied by the client, as were the banners on the other three pages.
 *
 * Wording is written for each page and is not shared with the service pages.
 *
 * The copy lives in the CMS ("Ad page" entries). cms/data/ad-pages.json is the
 * content the pages started with: the CMS imports it on its first run, and the
 * site falls back to it if the CMS can't be reached.
 */

export type LandingIcon =
  | "desktop"
  | "laptop"
  | "tv"
  | "mobile"
  | "battery"
  | "ac"
  | "fridge"
  | "washer"
  | "printer"
  | "plug"
  | "chip"
  | "solar"
  | "home"
  | "shop"
  | "office"
  | "search"
  | "tag"
  | "lock"
  | "shield"
  | "certified"
  | "warehouse"
  | "recycle"
  | "rupee"
  | "truck"
  | "server"
  | "router"
  | "rack"
  | "tower"
  | "magnet"
  | "erase"
  | "shred"
  | "document"
  | "calendar"
  | "layers"
  | "tools"
  | "bank"
  | "factory"
  | "government"
  | "users";

export type LandingPage = {
  /** Area the ads target: the folder under /lp/ (Chennai or all of Tamil Nadu). */
  region: AdRegion;
  slug: string;
  /** The main service the form preselects (lib/site.ts mainServices name). */
  service: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    /** H1 in two parts: the second is shown in green with a swoosh under it. */
    title: string;
    accent: string;
    intro: string;
    /** Hero picture; leave it out when the page uses drawn art instead. */
    image?: StaticImageData;
    /** The hero picture was uploaded to the CMS rather than built in. */
    uploaded?: boolean;
    /** Description of the hero picture or art, for screen readers. */
    imageAlt: string;
    /** Drawn, animated objects in place of a picture, matched to the service (HeroDevicesArt): the headline is centred between them. */
    art?: HeroArt;
    /**
     * A photo or designed banner in a rounded frame, rather than an
     * illustration on white: "cover" crops it to 4:3, "full" shows it whole
     * (for client artwork with words in it).
     */
    photo?: "cover" | "full";
    /** Three tiles under the image. */
    pillars: { icon: LandingIcon; title: string; sub: string }[];
    /** Main button (opens the quote pop-up) and the call button beside it; phones show the short labels. */
    cta: string;
    ctaShort: string;
    call: string;
    callShort: string;
    /** Header button label, when the short hero label is too long for it (defaults to ctaShort). */
    headerCta?: string;
    /** Drawn-art pages: a short trust line in a pill above the headline. */
    badge?: string;
    /** Drawn-art pages: three short promises shown with ticks under the buttons. */
    assurance?: string[];
  };
  form: { title: string; intro: string; submit: string; note: string };
  items: { title: string; intro: string; cta: string; list: { icon: LandingIcon; label: string }[] };
  audiences: { title: string; intro: string; list: { icon: LandingIcon; title: string; body: string }[] };
  /** Optional: the cities the page's ads target, shown as place tiles. The first (where the branches are) spans the full row. */
  cities?: { title: string; intro: string; list: { name: string; note: string }[]; cta: string };
  steps: { title: string; intro: string; cta: string; list: { title: string; body: string }[] };
  reasons: {
    title: string;
    intro: string;
    image: StaticImageData;
    imageAlt: string;
    /** The picture was uploaded to the CMS rather than built in. */
    uploaded?: boolean;
    list: { icon: LandingIcon; title: string; body: string }[];
  };
  faq: { title: string; list: { q: string; a: string }[] };
  closing: { title: string; body: string; cta: string };
  /** Opening line of a WhatsApp chat started from this page. */
  whatsappText: string;
};

type Pic = { picture?: string | null; image?: CmsImage | null };
type Icon = { icon: LandingIcon };

/** An ad page as the CMS sends it (and as the starting-content file stores it). */
type CmsAdPage = {
  region: AdRegion;
  slug: string;
  service: string;
  metaTitle: string;
  metaDescription: string;
  hero: Pic & {
    title: string;
    accent: string;
    intro: string;
    imageAlt: string;
    photo?: "cover" | "full" | null;
    art?: HeroArt | null;
    pillars: (Icon & { title: string; sub: string })[];
    cta: string;
    ctaShort: string;
    call: string;
    callShort: string;
    headerCta?: string | null;
    badge?: string | null;
    assurance?: { text: string }[] | null;
  };
  form: LandingPage["form"];
  items: { title: string; intro: string; cta: string; list: (Icon & { label: string })[] };
  audiences: { title: string; intro: string; list: (Icon & { title: string; body: string })[] };
  cities?: { title: string; intro: string; cta: string; list: { name: string; note: string }[] } | null;
  steps: { title: string; intro: string; cta: string; list: { title: string; body: string }[] };
  reasons: Pic & { title: string; intro: string; imageAlt: string; list: (Icon & { title: string; body: string })[] };
  faq: { title: string; items: { question: string; answer: string }[] };
  closing: LandingPage["closing"];
  whatsappText: string;
};

const fallback = startingPages as CmsAdPage[];

/** An uploaded CMS image wins over the built-in picture. */
function picture(p: Pic): { image?: StaticImageData; uploaded?: boolean } {
  if (p.image) return { image: { src: mediaUrl(p.image.url), width: p.image.width, height: p.image.height }, uploaded: true };
  const image = p.picture ? pictures[p.picture] : undefined;
  return image ? { image } : {};
}

const opt = <T,>(v: T | null | undefined) => v ?? undefined;
const pick = <T extends object, K extends keyof T>(o: T, keys: K[]) => Object.fromEntries(keys.map((k) => [k, o[k]])) as Pick<T, K>;

function toLanding(p: CmsAdPage): LandingPage {
  const h = p.hero;
  const reasons = picture(p.reasons);
  return {
    region: p.region,
    slug: p.slug,
    service: p.service,
    metaTitle: p.metaTitle,
    metaDescription: p.metaDescription,
    hero: {
      title: h.title,
      accent: h.accent,
      intro: h.intro,
      ...picture(h),
      imageAlt: h.imageAlt,
      art: opt(h.art),
      photo: opt(h.photo),
      pillars: h.pillars.map((x) => pick(x, ["icon", "title", "sub"])),
      cta: h.cta,
      ctaShort: h.ctaShort,
      call: h.call,
      callShort: h.callShort,
      headerCta: opt(h.headerCta),
      badge: opt(h.badge),
      assurance: h.assurance?.length ? h.assurance.map((a) => a.text) : undefined,
    },
    form: pick(p.form, ["title", "intro", "submit", "note"]),
    items: { ...pick(p.items, ["title", "intro", "cta"]), list: p.items.list.map((x) => pick(x, ["icon", "label"])) },
    audiences: { ...pick(p.audiences, ["title", "intro"]), list: p.audiences.list.map((x) => pick(x, ["icon", "title", "body"])) },
    cities: p.cities
      ? { ...pick(p.cities, ["title", "intro", "cta"]), list: p.cities.list.map((x) => pick(x, ["name", "note"])) }
      : undefined,
    steps: { ...pick(p.steps, ["title", "intro", "cta"]), list: p.steps.list.map((x) => pick(x, ["title", "body"])) },
    reasons: {
      title: p.reasons.title,
      intro: p.reasons.intro,
      // Every ad page has a picture here; the warehouse photo stands in if none is set.
      image: reasons.image ?? warehouse,
      uploaded: reasons.uploaded,
      imageAlt: p.reasons.imageAlt,
      list: p.reasons.list.map((x) => pick(x, ["icon", "title", "body"])),
    },
    faq: { title: p.faq.title, list: p.faq.items.map((x) => ({ q: x.question, a: x.answer })) },
    closing: pick(p.closing, ["title", "body", "cta"]),
    whatsappText: p.whatsappText,
  };
}

const image = (key: string) => ({
  [`${key}[fields][0]`]: "url",
  [`${key}[fields][1]`]: "width",
  [`${key}[fields][2]`]: "height",
});

/** Everything an ad page needs, including the fields inside each section. */
const fullPage = {
  "populate[hero][populate][pillars]": "true",
  "populate[hero][populate][assurance]": "true",
  ...image("populate[hero][populate][image]"),
  "populate[form]": "true",
  "populate[items][populate][list]": "true",
  "populate[audiences][populate][list]": "true",
  "populate[cities][populate][list]": "true",
  "populate[steps][populate][list]": "true",
  "populate[reasons][populate][list]": "true",
  ...image("populate[reasons][populate][image]"),
  "populate[faq][populate][items]": "true",
  "populate[closing]": "true",
};

/** One published ad page, or null if there is none at this address. */
export async function getLandingPage(region: string, slug: string): Promise<LandingPage | null> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: CmsAdPage[] }>("/ad-pages", {
    ...fullPage,
    "filters[region][$eq]": region,
    "filters[slug][$eq]": slug,
  });
  if (!res) {
    // CMS unreachable: serve the built-in copy and look again soon.
    cacheLife("minutes");
    const local = fallback.find((p) => p.region === region && p.slug === slug);
    return local ? toLanding(local) : null;
  }
  const page = res.data[0];
  if (page) cacheLife("hours");
  // Missing pages are rechecked often, in case one is published under this address.
  else cacheLife("minutes");
  return page ? toLanding(page) : null;
}

/** Regions and slugs of all published ad pages. */
export async function getLandingPageList(): Promise<{ region: string; slug: string }[]> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: { region: string; slug: string }[] }>("/ad-pages", {
    "fields[0]": "region",
    "fields[1]": "slug",
    "pagination[pageSize]": "200",
  });
  if (!res) {
    cacheLife("minutes");
    return fallback.map((p) => ({ region: p.region, slug: p.slug }));
  }
  cacheLife("hours");
  return res.data.map((p) => ({ region: p.region, slug: p.slug }));
}

export const landingPagePath = (p: Pick<LandingPage, "region" | "slug">) => `${adLandingBase}${p.region}/${p.slug}`;
