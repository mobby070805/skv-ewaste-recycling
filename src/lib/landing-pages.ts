import type { StaticImageData } from "next/image";
import ewasteToCash from "@/assets/images/lp-ewaste-to-cash.webp";
import warehouse from "@/assets/images/gallery-collection.webp";

/**
 * Landing pages for paid ads, at /lp/chennai/<slug> (adLandingBase in
 * lib/pages.ts). One focused page per main service: no menu, no links away,
 * one form and call / WhatsApp buttons. Kept out of the sitemap and marked
 * noindex, so they never compete with the service pages in search.
 *
 * Certification marks and the key figures are shown as on the homepage's
 * phone layout (the client approved them for these pages); no Google or
 * Justdial logos.
 *
 * The hero image (old IT equipment traded for cash) was supplied by the client.
 *
 * Wording is written for each page and is not shared with the service pages.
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
  | "rupee";

export type LandingPage = {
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
    image: StaticImageData;
    imageAlt: string;
    /** Three tiles under the image. */
    pillars: { icon: LandingIcon; title: string; sub: string }[];
    /** Main button (opens the quote pop-up) and the call button beside it; phones show the short labels. */
    cta: string;
    ctaShort: string;
    call: string;
    callShort: string;
  };
  form: { title: string; intro: string; submit: string; note: string };
  items: { title: string; intro: string; cta: string; list: { icon: LandingIcon; label: string }[] };
  audiences: { title: string; intro: string; list: { icon: LandingIcon; title: string; body: string }[] };
  steps: { title: string; intro: string; cta: string; list: { title: string; body: string }[] };
  reasons: {
    title: string;
    intro: string;
    image: StaticImageData;
    imageAlt: string;
    list: { icon: LandingIcon; title: string; body: string }[];
  };
  faq: { title: string; list: { q: string; a: string }[] };
  closing: { title: string; body: string; cta: string };
  /** Opening line of a WhatsApp chat started from this page. */
  whatsappText: string;
};

export const landingPages: LandingPage[] = [
  {
    slug: "e-waste-recycling-service",
    service: "E-Waste Recycling",
    metaTitle: "E-Waste Collected From Your Door, Chennai | Free Inspection | SKV",
    metaDescription:
      "Old computers, TVs, ACs or batteries to clear? SKV inspects for free, quotes before collection and recycles at an authorised facility. For households, shops and offices anywhere in Chennai.",
    hero: {
      title: "Turn Your Old IT & Electronic Assets",
      accent: "into Value",
      intro: "We collect, recycle and buy your e-waste with a secure, compliant and eco-friendly process.",
      image: ewasteToCash,
      imageAlt: "Old monitors, a laptop, a printer and network equipment, with arrows to a green rupee wallet and gold coins",
      pillars: [
        { icon: "recycle", title: "We Collect", sub: "Your E-Waste" },
        { icon: "shield", title: "Secure & Compliant", sub: "Recycling" },
        { icon: "rupee", title: "Pay You", sub: "for the Value" },
      ],
      cta: "Book Now",
      ctaShort: "Book Now",
      call: "Talk to Our Team",
      callShort: "Call Us",
    },
    form: {
      title: "Get your free quote",
      intro: "Leave your name and number. Our team calls you back to go over your items and the rate.",
      submit: "Get my free quote",
      note: "The inspection costs nothing. You decide once you’ve heard the price.",
    },
    items: {
      title: "If it has a plug or a battery, we collect it",
      intro: "A single appliance or a storeroom’s worth. Not sure an item qualifies? A quick photo on WhatsApp settles it.",
      cta: "Price my items",
      list: [
        { icon: "desktop", label: "Computers & monitors" },
        { icon: "laptop", label: "Laptops" },
        { icon: "tv", label: "LED, LCD & CRT TVs" },
        { icon: "mobile", label: "Phones & tablets" },
        { icon: "battery", label: "Batteries & power banks" },
        { icon: "ac", label: "Split & window ACs" },
        { icon: "fridge", label: "Fridges & freezers" },
        { icon: "washer", label: "Washing machines" },
        { icon: "printer", label: "Printers & cartridges" },
        { icon: "plug", label: "Cables & wiring" },
        { icon: "chip", label: "Circuit boards & RAM" },
        { icon: "solar", label: "Solar panels & inverters" },
      ],
    },
    audiences: {
      title: "One dead fridge or a whole floor of PCs",
      intro: "The same doorstep service, sized to whatever you’re clearing.",
      list: [
        {
          icon: "home",
          title: "Homes",
          body: "Moving house or clearing the loft? Even one broken appliance or a drawer of old chargers is worth a call.",
        },
        {
          icon: "shop",
          title: "Shops",
          body: "Electronics stores and repair counters can hand over faulty stock, returned units and spare parts in one go.",
        },
        {
          icon: "office",
          title: "Offices",
          body: "Desktops, printers and battery backups collected on a date you choose, with a certificate for your files.",
        },
      ],
    },
    steps: {
      title: "Cleared in three easy steps",
      intro: "One clear price, settled before our crew lifts a thing.",
      cta: "Start with a free quote",
      list: [
        {
          title: "Tell us what you have",
          body: "Use the form, ring us or send photos on WhatsApp, along with your area of Chennai.",
        },
        {
          title: "Hear the rate first",
          body: "We assess at your place or from the pictures, then confirm a figure per piece or per kilo. Nothing moves until you agree.",
        },
        {
          title: "We carry it all out",
          body: "Our crew packs and loads everything, it goes to our authorised facility for recycling, and your certificate follows.",
        },
      ],
    },
    reasons: {
      title: "Why Chennai trusts SKV with its e-waste",
      intro: "A licensed recycler with its own storage network, not a passing scrap cart.",
      image: warehouse,
      imageAlt: "Warehouse staff checking boxed appliances stacked on pallets",
      list: [
        { icon: "search", title: "Free assessment", body: "No fee to look at your items, in person or over photos." },
        { icon: "tag", title: "Upfront, fair rates", body: "A per-item or per-kilo figure you hear before anything is loaded." },
        { icon: "lock", title: "Your data stays private", body: "Any device that holds data gets erased or physically destroyed beforehand." },
        { icon: "shield", title: "Hazards handled right", body: "Battery packs moved with care; AC and fridge gas recovered, never vented." },
        { icon: "certified", title: "Licensed & certified", body: "Authorised by TNPCB; certified to ISO 14001, R2v3 and ISO 9001." },
        { icon: "warehouse", title: "Room for big lots", body: "15+ warehouses give a large clearance space to be stored and sorted." },
      ],
    },
    faq: {
      title: "Before you book",
      list: [
        {
          q: "Is the inspection really free?",
          a: "Yes. Assessing your items costs nothing, whether we visit or work from photos, and you only go ahead if the price suits you.",
        },
        {
          q: "Will you come for just one or two items?",
          a: "Yes. Households and small shops are welcome, even when there’s only a single appliance to collect.",
        },
        {
          q: "Do you pay for old electronics?",
          a: "When something still has resale or material worth, you’re paid for it. The amount is agreed before collection.",
        },
        {
          q: "Which parts of Chennai do you cover?",
          a: "The whole city and its edges, from Tambaram and Poonamallee to Adyar, Ambattur, Perungudi and Sriperumbudur.",
        },
        {
          q: "What happens to the data on my old devices?",
          a: "Phones, laptops and loose drives are cleared of data or destroyed ahead of recycling, so nothing personal leaves with them.",
        },
        {
          q: "Will I get proof that it was recycled?",
          a: "Yes. A recycling certificate is issued after each collection as your record of proper disposal.",
        },
      ],
    },
    closing: {
      title: "Ready to reclaim that space?",
      body: "Tell us what’s gathering dust and we’ll send you a price.",
      cta: "Get my free quote",
    },
    whatsappText: "Hello SKV, I saw your ad. Please share a free quote for collecting my e-waste in Chennai.",
  },
];

export const getLandingPage = (slug: string) => landingPages.find((p) => p.slug === slug);
