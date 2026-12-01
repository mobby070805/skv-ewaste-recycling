/**
 * Single source of truth for SKV business information.
 *
 * Everything here is taken from SKV's existing website (skvewasterecycling.com:
 * home, /about/, /services/ and service pages), as reviewed in November 2026.
 * Do not add certifications, statistics or client names that SKV has not
 * published or confirmed in writing.
 */

export const site = {
  name: "SKV E-Waste Recycling",
  legalName: "SKV E-Waste Recycling Pvt. Ltd.",
  url: "https://www.skvewasterecycling.com",
  phoneDisplay: "+91 95147 51475",
  phoneHref: "tel:+919514751475",
  phoneSchema: "+91-95147-51475",
  whatsappNumber: "919514751475",
  email: "info@skvewaste.com",
  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/skvewasterecyclingpvtltd/",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/skvewasterecycling/",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/skv-e-waste-recycling-pvt-ltd/",
    },
  ],
} as const;

/** SKV's founder, shown on the About page. Details from his LinkedIn profile, supplied by SKV. */
export const founder = {
  name: "Venkatesh Elumalai",
  role: "Founder & CEO",
  since: 2013,
  linkedin: "https://www.linkedin.com/in/venkatesh-elumalai-e-waste-recycler/",
} as const;

export const whatsappHref = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

/**
 * mapQuery finds each office's own Google Business listing (exact pin, name and reviews).
 * The first office (Ambattur) is the head office.
 */
export const offices = [
  {
    city: "Chennai",
    area: "Ambattur",
    lines: [
      "No. 154 A&B, 1st Floor, 8th Mahatma Gandhi Road,",
      "Tass Industrial Area, Sidco Industrial Estate,",
      "Ambattur, Chennai, Tamil Nadu 600098",
    ],
    street:
      "No. 154 A&B, 1st Floor, 8th Mahatma Gandhi Road, Tass Industrial Area, Sidco Industrial Estate, Ambattur",
    locality: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600098",
    mapQuery: "SKV E-Waste Recycling, Ambattur, Chennai",
  },
  {
    city: "Chennai",
    area: "Arumbakkam",
    lines: [
      "1st Floor, No. 1, Maraimalai Adigalar Street,",
      "Balavinayagar Nagar, Q Block, MMDA Colony,",
      "Arumbakkam, Chennai, Tamil Nadu 600106",
    ],
    street:
      "1st Floor, No. 1, Maraimalai Adigalar Street, Balavinayagar Nagar, Q Block, MMDA Colony, Arumbakkam",
    locality: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600106",
    // The full street address pins this branch exactly; a name search finds the other SKV branches.
    mapQuery:
      "1st Floor No 1, Maraimalai Adigalar St, Balavinayagar Nagar, MMDA Colony, Arumbakkam, Chennai, Tamil Nadu 600106",
  },
  {
    city: "Chennai",
    area: "TIDEL Park, Taramani",
    lines: [
      "No. 4, D Block, F1, First Floor,",
      "TIDEL Park, Taramani,",
      "Chennai, Tamil Nadu 600113",
    ],
    street: "No. 4, D Block, F1, First Floor, TIDEL Park, Taramani",
    locality: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600113",
    mapQuery: "SKV E-Waste Recycling, TIDEL Park, Taramani, Chennai",
  },
  {
    city: "Mumbai",
    area: "Andheri West",
    lines: [
      "No. 103, Shiv Shakti CHS, 1st Floor,",
      "Andheri RTO, Anna Nagar, Andheri West,",
      "Mumbai, Maharashtra 400053",
    ],
    street:
      "No. 103, Shiv Shakti CHS, 1st Floor, Andheri RTO, Anna Nagar, Andheri West",
    locality: "Mumbai",
    region: "Maharashtra",
    postalCode: "400053",
    mapQuery: "SKV E-Waste Recycling, Andheri West, Mumbai",
  },
] as const;

/**
 * SKV's branch listings on Google Business Profile and Justdial, shown in
 * "Find us online".
 */
export const branchListings = [
  {
    area: "Ambattur",
    city: "Chennai",
    headOffice: true,
    google: "https://share.google/DsSFGzGstwJ0GeLZ5",
    justdial: "https://jsdl.in/DT-20LU7JOCUP8",
  },
  {
    area: "Arumbakkam",
    city: "Chennai",
    headOffice: false,
    google: "https://share.google/QNGE023Pu1VPbpOm4",
    justdial: "https://jsdl.in/DT-208FRASG5KH",
  },
  {
    area: "TIDEL Park, Taramani",
    city: "Chennai",
    headOffice: false,
    google: "https://share.google/MzdEtUDzSRXYCLJuT",
    justdial: "https://jsdl.in/DT-2087NIPQUSL",
  },
  {
    area: "Andheri West",
    city: "Mumbai",
    headOffice: false,
    google: "https://share.google/ZgrbF9OzsT4Y5bhcl",
    justdial: "https://jsdl.in/DT-43Q8EPXY58O",
  },
] as const;

/**
 * Figures published on skvewasterecycling.com/about/. Confirm with SKV before
 * changing. The office count was updated from 3 to 4 at SKV's request on
 * 2026-11-30, when the Arumbakkam branch was added.
 */
export const stats = [
  { value: 10, suffix: "K+", label: "Completed projects" },
  { value: 15, suffix: "K+", label: "Satisfied customers" },
  { value: 15, suffix: "+", label: "Warehouses" },
  { value: offices.length, suffix: "", label: "Offices in Chennai & Mumbai" },
] as const;

/**
 * Certification marks displayed on skvewasterecycling.com. Certificate numbers,
 * issuing bodies and validity dates are not published on the existing site —
 * obtain them from SKV before adding detail.
 */
export const certifications = ["ISO 9001", "ISO 14001", "R2"] as const;

export const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/#industries" },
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

export const enquiryHref = "/#enquiry";
