/**
 * Records each lead-form submission (components/ui/LeadForm.tsx) as a row
 * in SKV's Google Sheet, via the Apps Script web app in
 * google-apps-script/leads.gs, which also emails the lead to SKV. The script
 * URL and shared secret live only in server environment variables:
 *   LEADS_WEBHOOK_URL     the Apps Script deployment's /exec URL
 *   LEADS_WEBHOOK_SECRET  the same value as SECRET in leads.gs
 * Without them this returns 503, and the form asks the visitor to call or
 * WhatsApp instead.
 */

import { cleanPhone, detailsGiven, leadProblem, needsDetails } from "@/lib/lead-check";
import { adLandingBase } from "@/lib/pages";

const LIMITS = {
  name: 120,
  company: 160,
  phone: 40,
  email: 160,
  service: 80,
  location: 120,
  message: 2000,
} as const;
type Field = keyof typeof LIMITS;
// The form asks for name and phone (required), and service, equipment & quantity (`message`)
// and location (all optional).
// The other fields stay so the sheet keeps its columns and older rows line up.
const REQUIRED: Field[] = ["name", "phone"];

/* Simple per-IP limit: at most 5 submissions per 10 minutes per server instance. */
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

/*
 * Repeat submissions, held in memory only (the privacy policy says an IP
 * address is not stored with an enquiry): the sheet gets a note, never the IP.
 */
const PHONE_MS = 24 * 60 * 60_000;
const CONNECTION_MS = 60 * 60_000;
type Sent = { phone: string; ip: string; details: string; at: number };
let sentLeads: Sent[] = [];

const ago = (at: number) => {
  const min = Math.max(1, Math.round((Date.now() - at) / 60_000));
  return min < 60 ? `${min} min ago` : `${Math.round(min / 60)} h ago`;
};

const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  const url = process.env.LEADS_WEBHOOK_URL;
  const secret = process.env.LEADS_WEBHOOK_SECRET;
  if (!url || !secret) return json({ ok: false, error: "Lead tracking is not configured" }, 503);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }

  // Honeypot: real visitors never see or fill the "website" field.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true });

  const lead = {} as Record<Field, string>;
  for (const key of Object.keys(LIMITS) as Field[]) {
    const value = typeof body[key] === "string" ? (body[key] as string).trim() : "";
    lead[key] = value.slice(0, LIMITS[key]);
  }
  if (REQUIRED.some((k) => !lead[k])) return json({ ok: false, error: "Missing required fields" }, 400);
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return json({ ok: false, error: "Invalid email" }, 400);

  const referer = request.headers.get("referer") ?? "";
  const ad = adDetails(referer);
  const onAdPage = "source" in ad;
  const problem = leadProblem(lead, onAdPage);
  if (problem) return json({ ok: false, error: problem.message, field: problem.field }, 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return json({ ok: false, error: "Too many requests" }, 429);

  const phone = cleanPhone(lead.phone);
  const details = JSON.stringify(lead);
  sentLeads = sentLeads.filter((s) => Date.now() - s.at < PHONE_MS).slice(-2000);
  const samePhone = sentLeads.findLast((s) => s.phone === phone);
  // The very same form again: already in the sheet, so thank the visitor without a second row.
  if (sentLeads.some((s) => s.details === details)) return json({ ok: true, repeat: true });

  const notes: string[] = [];
  if (samePhone) notes.push(`Same number sent a form ${ago(samePhone.at)}`);
  const sameConnection = ip === "unknown" ? undefined : sentLeads.findLast((s) => s.ip === ip && s.phone !== phone && Date.now() - s.at < CONNECTION_MS);
  if (sameConnection) notes.push(`Same internet connection sent a different number ${ago(sameConnection.at)}`);
  const seconds = Number(body.seconds);
  if (body.seconds !== undefined && seconds >= 0 && seconds < 3) notes.push("Form filled in under 3 seconds");
  if (onAdPage && needsDetails(lead.service) && !detailsGiven(lead.message)) notes.push("No equipment details given");
  if (/^(test|testing|asdf|abc|xyz|demo)\b|[_@#$%]/i.test(lead.name)) notes.push("Unusual name");

  const payload = {
    secret,
    lead: {
      ...lead,
      channel: "Website form",
      page: referer.slice(0, 200),
      ...ad,
      check: notes.join("; "),
    },
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!out?.ok) {
      console.error("[leads] sheet rejected the lead:", res.status, out?.error ?? "no JSON reply");
      return json({ ok: false, error: "Could not record lead" }, 502);
    }
    sentLeads.push({ phone, ip, details, at: Date.now() });
    return json({ ok: true, repeat: Boolean(samePhone) });
  } catch (err) {
    console.error("[leads] sheet request failed:", err);
    return json({ ok: false, error: "Could not record lead" }, 502);
  }
}

/**
 * Leads sent from an ad landing page (/lp/…) are marked as ad leads, so the
 * sheet's script files them on its "Ads Leads" tab, with the campaign details
 * the ad link carried (utm_* tags and Google's click ID).
 */
function adDetails(referer: string) {
  let url: URL;
  try {
    url = new URL(referer);
  } catch {
    return {};
  }
  if (!url.pathname.startsWith(adLandingBase)) return {};
  const q = (key: string) => (url.searchParams.get(key) ?? "").slice(0, 120);
  return {
    channel: "Ad landing page",
    source: "ads",
    landingPage: url.pathname,
    utmSource: q("utm_source"),
    utmCampaign: q("utm_campaign"),
    utmTerm: q("utm_term"),
    gclid: q("gclid"),
  };
}
