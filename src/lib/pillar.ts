/**
 * Content for a "pillar" service page (e.g. /chennai/e-waste-recycling-service).
 * Every pillar page uses the same sections (components/chennai) and differs
 * only in this data. The data is written in the CMS ("Service page" in
 * Strapi) and mapped to this shape in lib/service-pages.ts.
 */

import type { SectionDesigns } from "@/lib/page-designs";

import type { CmsImage } from "@/lib/cms";

/** Icons the pillar sections can show; mapped to components in ChennaiSections.tsx. */
export type IconKey =
  // devices and items
  | "computer"
  | "laptop"
  | "tv"
  | "mobile"
  | "battery"
  | "ac"
  | "fridge"
  | "washer"
  | "printer"
  | "electrical"
  | "pcb"
  | "solar"
  | "server"
  | "rack"
  // services and reasons
  | "recycle"
  | "magnet"
  | "erase"
  | "shield"
  | "office"
  | "certified"
  | "inspection"
  | "pickup"
  | "lock"
  | "pricing"
  | "warehouses"
  | "contact"
  | "records"
  // industries
  | "banks"
  | "corporates"
  | "telecom"
  | "government"
  | "datacentres"
  | "manufacturing";

export type FeatureLayout = "factors" | "comparison" | "checklist" | "explainer";

export type PageFeature = {
  layout: FeatureLayout;
  title: string;
  intro: string;
  body: string;
  /** `icon` is a FeatureIcon key (ChennaiFeature.tsx); null shows the point's number instead. */
  points: readonly { title: string; body: string; icon: string | null }[];
};

export type HeroPhoto =
  | "boards"
  | "server"
  | "drive"
  | "office"
  // The homepage service-card photos, one per main service.
  | "sorting-line"
  | "crate-sorting"
  | "drive-repair"
  | "office-clutter"
  // Cluster pages
  | "old-computers"
  | "laptop-stack"
  | "tv-pile"
  | "batteries"
  // Drawn for these pages
  | "old-phones"
  | "old-ac"
  | "old-fridge"
  | "old-appliances"
  | "printers"
  | "electrical-waste"
  | "pcb-pile"
  | "solar-panels"
  | "itad-laptop"
  | "server-rack"
  | "ups-batteries"
  | "certificate"
  | "blancco"
  | "shredding"
  | "storage-media"
  | "cubicles"
  | "server-room"
  | "office-move"
  // Industry pages (/industries/)
  | "bank-branch"
  | "corporate-it"
  | "telecom-site"
  | "government-office"
  | "factory-floor";

export type PillarContent = {
  /** Route of the page, also its canonical URL path. */
  path: string;
  /**
   * What the page's structured data describes: a service (default), one of the
   * company's credentials (/certifications), or a hub listing other pages.
   */
  schema: "service" | "credential" | "collection";
  /** Search and share text. `metaTitle` falls back to the H1. */
  metaTitle: string | null;
  description: string;
  shareImage: CmsImage | null;
  /** Last breadcrumb item (Home › Services › this). */
  breadcrumb: string;
  /** Small label above the H1. */
  eyebrow: string;
  h1: string;
  heroPoints: readonly string[];
  /** Label of the main call to action, used in hero, Why and Steps. */
  primaryCta: string;
  whatsappText: string;
  /** Short trust notes under the hero buttons. */
  trustNotes: readonly string[];
  /** Hero photo with floating cards. `photo` picks a built-in image (ChennaiSections.tsx); an uploaded `image` replaces it. */
  visual: {
    photo: HeroPhoto;
    image: CmsImage | null;
    alt: string;
    /** White card over the photo's top-left corner. */
    badge: { icon: IconKey; title: string; sub: string };
    /** Small pill at the photo's top-right. */
    pill: string;
    /** Second white card, over the bottom-right corner. */
    note: { icon: IconKey; title: string; sub: string };
  };
  why: {
    title: string;
    intro: string;
    reasons: readonly { icon: IconKey; title: string; body: string }[];
  };
  steps: {
    title: string;
    intro: string;
    items: readonly { title: string; body: string; link: { label: string; href: string } }[];
  };
  /** The "What we do" cards. A card links to `path` once that page is live (lib/pages.ts). */
  offer: {
    title: string;
    intro: string;
    items: readonly { key: string; icon: IconKey; title: string; body: string; path: string | null }[];
  };
  /** Optional "related services" cards, shown after "What we do"; each links to its page once live. */
  services: {
    title: string;
    intro: string;
    items: readonly { key: string; icon: IconKey; title: string; body: string; path: string | null }[];
  } | null;
  /** Optional sections (null hides them): smaller landing pages leave some out. */
  industries: {
    title: string;
    intro: string;
    /** Sector cards, worded for this page; `path` links a card to its industry page once that page is live. */
    items: readonly { key: IconKey; title: string; body: string; path: string | null }[];
    /** "Disposing in bulk? See our …" link to a sister page; shown only if that page is live. */
    crossLink: { lead: string; label: string; href: string } | null;
  } | null;
  /** Certifications section; card names are fixed, the one-line notes are per page. */
  certifications: {
    title: string;
    intro: string;
    notes: { tnpcb: string; iso14001: string; iso9001: string; r2: string };
  } | null;
  /** "Our Branches" section heading and intro. */
  branches: { title: string; intro: string } | null;
  /** Which design the shared Why, Steps and Offer sections use on this page (lib/page-designs.ts). */
  design: SectionDesigns;
  /** Off: the page links to no other pages in its content (no card, industry or area links). */
  linkOtherPages: boolean;
  /** Heading for the shared Google/Justdial block on this page; null keeps the default. */
  findUsTitle: string | null;
  /** Sections written for this page only, each in one of four layouts (see ChennaiFeature). */
  features: readonly PageFeature[];
  faq: { title: string; items: readonly { q: string; a: string }[] };
  /** Closing section beside the lead form (name, phone, optional location). */
  quote: { title: string; body: string };
};
