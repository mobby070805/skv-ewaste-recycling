/**
 * The site's structure: its address, menu, service names and the four main
 * service pages. Company details (names, phone, email, WhatsApp, offices,
 * social links, figures, founder) are content, edited in the CMS: read them
 * with getSettings() from lib/settings.ts.
 */

export const site = {
  url: "https://www.skvewasterecycling.com",
} as const;

/**
 * Certification marks displayed on skvewasterecycling.com. Certificate numbers,
 * issuing bodies and validity dates are not published on the existing site —
 * obtain them from SKV before adding detail.
 */
export const certifications = ["ISO 9001", "ISO 14001", "R2"] as const;

/** Header menu. No Home item (the logo links home); Certifications last (Devakar, 19 Dec 2026). */
export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Certifications", href: "/certifications" },
] as const;

/** Footer "Company" column: Home and the header links, with the Industries hub, which isn't in the header. */
export const footerCompanyLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Certifications", href: "/certifications" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

/** Service names, also used as the enquiry form's options. */
export const serviceNames = [
  "E-Waste Recycling",
  "IT Office Demolition",
  "HDD Degaussing",
  "Blancco Data Erasing",
  "Data Sanitisation",
  "IT Asset Recovery",
  "Desktop & Laptop Buyback",
  "Infrastructure Disposal",
] as const;

export type ServiceName = (typeof serviceNames)[number];

/**
 * SKV's four main services, in the client's page-plan order (P1–P4). Each has
 * its own pillar page at `path`; the homepage cards and the footer list them.
 * `anchor` is the homepage card's id (#service-…), kept from the old card
 * names so existing links to it still land on the right card. `service` is
 * the enquiry-form option it pre-selects.
 */
export const mainServices = [
  {
    name: "E-Waste Recycling",
    path: "/chennai/e-waste-recycling-service",
    anchor: "e-waste-recycling",
    service: "E-Waste Recycling",
    summary: "Doorstep pickup for homes, shops and offices",
  },
  {
    name: "Corporate E-Waste Recycling",
    path: "/chennai/corporate-e-waste-recycling-service",
    anchor: "it-asset-recovery",
    service: "IT Asset Recovery",
    summary: "Bulk IT disposal with audit-ready records",
  },
  {
    name: "Hard Disk Degaussing",
    path: "/chennai/hard-disk-degaussing-service",
    anchor: "hdd-degaussing",
    service: "HDD Degaussing",
    summary: "Magnetic erasure for retired hard drives",
  },
  {
    name: "Office Demolition",
    path: "/chennai/office-demolition-service",
    anchor: "it-office-demolition",
    service: "IT Office Demolition",
    summary: "Clearing offices, IT floors and cabling",
  },
] as const satisfies readonly { name: string; path: string; anchor: string; service: ServiceName; summary: string }[];

export const serviceSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** The page that explains each service name. */
export const servicePath: Record<ServiceName, string> = {
  "E-Waste Recycling": "/chennai/e-waste-recycling-service",
  "IT Office Demolition": "/chennai/office-demolition-service",
  "HDD Degaussing": "/chennai/hard-disk-degaussing-service",
  "Blancco Data Erasing": "/chennai/blancco-data-erasure",
  "Data Sanitisation": "/chennai/ssd-media-destruction",
  "IT Asset Recovery": "/chennai/corporate-e-waste-recycling-service",
  "Desktop & Laptop Buyback": "/chennai/computer-scrap-buyers",
  "Infrastructure Disposal": "/chennai/it-infrastructure-removal",
};
