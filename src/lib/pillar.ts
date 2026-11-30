/**
 * Content for a "pillar" service page (e.g. /chennai/e-waste-recycling-service).
 * Every pillar page uses the same sections (components/chennai) and differs
 * only in this data. The data is written in the CMS ("Service page" in
 * Strapi) and mapped to this shape in lib/service-pages.ts.
 */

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

export type HeroPhoto =
  | "boards"
  | "server"
  | "drive"
  | "office"
  // The homepage service-card photos, one per main service.
  | "sorting-line"
  | "crate-sorting"
  | "drive-repair"
  | "office-clutter";

export type PillarContent = {
  /** Route of the page, also its canonical URL path. */
  path: string;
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
  industries: {
    title: string;
    intro: string;
    /** Sector cards, worded for this page. */
    items: readonly { key: IconKey; title: string; body: string }[];
    /** "Disposing in bulk? See our …" link to a sister page; shown only if that page is live. */
    crossLink: { lead: string; label: string; href: string } | null;
  };
  /** Certifications section; card names are fixed, the one-line notes are per page. */
  certifications: {
    title: string;
    intro: string;
    notes: { tnpcb: string; iso14001: string; iso9001: string; r2: string };
  };
  /** "Our Branches" section heading and intro. */
  branches: { title: string; intro: string };
  faq: { title: string; items: readonly { q: string; a: string }[] };
  /** Closing section beside the lead form (name, phone, optional location). */
  quote: { title: string; body: string };
};
