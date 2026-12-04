import { cacheLife, cacheTag } from "next/cache";
import startingSettings from "../../cms/data/site-settings.json";
import { CMS_TAG, get } from "@/lib/cms";
import { site as siteRoot } from "@/lib/site";

/**
 * Company details used across the whole site (names, phone, email, WhatsApp,
 * offices, social links, figures, founder). Edited in the CMS as "Site
 * settings". cms/data/site-settings.json is the starting copy: the CMS imports
 * it on a new database, and the site falls back to it if the CMS can't be
 * reached. Edit the details in the CMS, not in that file.
 */

export type Office = {
  area: string;
  city: string;
  headOffice: boolean;
  /** The address as it is printed, one line per entry. */
  lines: string[];
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  /** Google Maps search that finds this office's own listing. */
  mapQuery: string;
  google: string | null;
  justdial: string | null;
};

export type Stat = { value: number; suffix: string; label: string };

export type Settings = {
  name: string;
  legalName: string;
  /** e.g. "+91 95 1475 1475", see easyPhone() */
  phoneDisplay: string;
  /** e.g. "tel:+919514751475" */
  phoneHref: string;
  /** e.g. "+91-95147-51475", for structured data */
  phoneSchema: string;
  whatsappNumber: string;
  email: string;
  topBar: string;
  social: { label: string; href: string }[];
  offices: Office[];
  stats: Stat[];
  founder: { name: string; role: string; since: number | null; linkedin: string | null };
};

type CmsSettings = {
  companyName: string;
  legalName: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  topBarText?: string | null;
  socialLinks?: { platform: string; url: string }[];
  offices: {
    area: string;
    city: string;
    headOffice?: boolean | null;
    addressLines: string;
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    mapQuery: string;
    googleListing?: string | null;
    justdialListing?: string | null;
  }[];
  stats?: { value: number; suffix?: string | null; label: string }[];
  founderName?: string | null;
  founderRole?: string | null;
  founderSince?: number | null;
  founderLinkedin?: string | null;
};

/**
 * How the number is shown everywhere on the site: +91 95 1475 1475, so people remember the
 * repeated 1475, however it is spaced in the CMS. Non-breaking spaces keep it on one line.
 * Numbers that aren't a 10-digit Indian mobile are shown as written.
 */
function easyPhone(phone: string) {
  const m = phone.replace(/[^\d+]/g, "").match(/^\+91(\d{2})(\d{4})(\d{4})$/);
  return m ? ["+91", m[1], m[2], m[3]].join("\u00a0") : phone;
}

function toSettings(s: CmsSettings): Settings {
  const phone = s.phone.trim();
  return {
    name: s.companyName,
    legalName: s.legalName,
    phoneDisplay: easyPhone(phone),
    phoneHref: `tel:${phone.replace(/[^\d+]/g, "")}`,
    phoneSchema: phone.replace(/\s+/g, "-"),
    whatsappNumber: s.whatsappNumber.replace(/\D/g, ""),
    email: s.email,
    topBar: s.topBarText ?? "",
    social: (s.socialLinks ?? []).map((l) => ({ label: l.platform, href: l.url })),
    offices: s.offices.map((o) => ({
      area: o.area,
      city: o.city,
      headOffice: Boolean(o.headOffice),
      lines: o.addressLines
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean),
      street: o.street,
      locality: o.locality,
      region: o.region,
      postalCode: o.postalCode,
      mapQuery: o.mapQuery,
      google: o.googleListing || null,
      justdial: o.justdialListing || null,
    })),
    stats: (s.stats ?? []).map((x) => ({ value: x.value, suffix: x.suffix ?? "", label: x.label })),
    founder: {
      name: s.founderName ?? "",
      role: s.founderRole ?? "",
      since: s.founderSince ?? null,
      linkedin: s.founderLinkedin || null,
    },
  };
}

/** The built-in copy, used when the CMS can't be reached. */
export const fallbackSettings = toSettings(startingSettings as CmsSettings);

/** Current company details from the CMS (cached; refreshed when the CMS reports an edit). */
export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheTag(CMS_TAG);
  const res = await get<{ data: CmsSettings | null }>("/site-setting", {
    "populate[socialLinks]": "true",
    "populate[offices]": "true",
    "populate[stats]": "true",
  });
  if (!res?.data) {
    cacheLife("minutes");
    return fallbackSettings;
  }
  cacheLife("hours");
  return toSettings(res.data);
}

export { toContact, whatsappLink } from "@/lib/contact";

/**
 * Fills placeholders in CMS text with the current company details, so answers
 * and notes stay correct when the details change: {phone}, {phoneHref} (digits for tel: links), {email},
 * {company}, {legalName}, {founder}, {founderRole}, {founderSince}.
 */
export function fillDetails(text: string, s: Settings): string {
  const values: Record<string, string> = {
    "{phone}": s.phoneDisplay,
    "{phoneHref}": s.phoneHref.replace(/^tel:/, ""),
    "{email}": s.email,
    "{company}": s.name,
    "{legalName}": s.legalName,
    "{founder}": s.founder.name,
    "{founderRole}": s.founder.role,
    "{founderSince}": s.founder.since ? String(s.founder.since) : "",
  };
  return Object.entries(values).reduce((out, [token, value]) => out.split(token).join(value), text);
}

/** The settings plus the site's own address, for metadata and structured data. */
export type SiteInfo = Settings & { url: string };
export async function getSiteInfo(): Promise<SiteInfo> {
  return { ...(await getSettings()), url: siteRoot.url };
}
