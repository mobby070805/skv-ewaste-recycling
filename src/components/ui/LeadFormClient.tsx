"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SELECT_SERVICE_EVENT } from "@/components/ui/EnquiryLink";
import { CheckCircleIcon, PhoneIcon } from "@/components/ui/Icons";
import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import { primaryBtn } from "@/components/ui/Section";
import { whatsappLink, type Contact } from "@/lib/contact";
import { mainServices } from "@/lib/site";

const field =
  "mt-2 w-full rounded-md border border-[#d6d3c9] bg-white px-3.5 py-3 text-[0.98rem] text-[#141414] placeholder:text-[#8f8f8f] transition-colors focus:border-[#0a5c1f] focus:ring-2 focus:ring-[#0a5c1f]/15 focus:outline-none";
const labelCls = "block font-display text-[0.78rem] font-bold tracking-[0.06em] text-[#141414] uppercase sm:text-[0.72rem]";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The site's one lead form: name and phone (required), a dropdown of the
 * four main services and location (both optional), and a single Book Now
 * button. Submitting posts to /api/leads, which adds a row to SKV's Leads
 * sheet; the sheet's script then emails the lead to SKV
 * (google-apps-script/leads.gs). Nothing opens on the visitor's side.
 *
 * `defaultService` preselects a main service (a service page passes its
 * own). A homepage service card's link selects its service through
 * SELECT_SERVICE_EVENT.
 */
export function LeadFormClient({
  defaultService = "",
  submitLabel = "Book Now",
  compact = false,
  contact: site,
}: {
  defaultService?: string;
  /** Text on the submit button; the ad landing pages use their own. */
  submitLabel?: string;
  /** Ad landing pages: tighter spacing and no service dropdown (the page's service is sent), so the button fits on a phone's first screen. */
  compact?: boolean;
  contact: Contact;
}) {
  const input = compact ? field.replace("mt-2 ", "mt-1.5 ").replace("py-3 ", "py-2.5 ") : field;
  const [status, setStatus] = useState<Status>("idle");
  const [service, setService] = useState<string>(defaultService);
  const [name, setName] = useState("");

  useEffect(() => {
    const onSelect = (e: Event) => {
      const picked = (e as CustomEvent<string>).detail;
      // Cards send either a main service's name or its enquiry-form option name.
      const match = mainServices.find((m) => m.name === picked || m.service === picked);
      if (match) setService(match.name);
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, service: service || "Not specified" }),
      });
      const out = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      if (res.ok && out?.ok) {
        // For Google Tag Manager: a "generate_lead" event lets an ads conversion tag count real submissions.
        const w = window as Window & { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer ?? [];
        w.dataLayer.push({ event: "generate_lead", lead_service: service || "Not specified", lead_page: window.location.pathname });
        setName(String(data.name ?? "").trim().split(/\s+/)[0] ?? "");
        setStatus("sent");
        form.reset();
        setService(defaultService);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-center py-6 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-[#e5f3d7] text-[#2f8a1b]">
          <CheckCircleIcon className="size-8" strokeWidth={1.8} />
        </span>
        <p className="mt-5 font-display text-[1.3rem] font-extrabold text-[#141414]">
          Thank you{name ? `, ${name}` : ""}!
        </p>
        <p className="mt-2 max-w-[22rem] text-[0.98rem] leading-[1.6] text-[#474747]">
          We&rsquo;ve received your booking. Our team will call you on the number you shared.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 font-display text-[0.85rem] font-semibold text-[#2f8a1b] underline underline-offset-4 hover:text-[#141414]"
        >
          Book another pickup
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "space-y-3.5" : "space-y-5"}>
      {/* Spam trap: hidden from people, often filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="lead-website">Website</label>
        <input id="lead-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="lead-name" className={labelCls}>
          Name <span aria-hidden="true">*</span>
        </label>
        <input id="lead-name" name="name" required minLength={2} autoComplete="name" className={input} />
      </div>
      <div>
        <label htmlFor="lead-phone" className={labelCls}>
          Phone number <span aria-hidden="true">*</span>
        </label>
        <input
          id="lead-phone"
          name="phone"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          pattern="[0-9+\s\-\(\)]{7,}"
          title="Please enter a valid phone number"
          className={input}
        />
      </div>
      <div className={compact ? "hidden" : undefined}>
        <label htmlFor="lead-service" className={labelCls}>
          Service
        </label>
        <select
          id="lead-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={`${input} ${service ? "" : "text-[#8f8f8f]"}`}
        >
          <option value="">Select a service</option>
          {mainServices.map((m) => (
            <option key={m.name} value={m.name} className="text-[#141414]">
              {m.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="lead-location" className={labelCls}>
          Location <span className="font-medium tracking-normal text-[#8f8f8f] normal-case">(optional)</span>
        </label>
        <input
          id="lead-location"
          name="location"
          autoComplete="address-level2"
          placeholder="Area or city"
          className={input}
        />
      </div>

      <button type="submit" disabled={status === "sending"} className={`${primaryBtn} w-full disabled:cursor-wait disabled:opacity-70`}>
        {status === "sending" ? "Sending…" : submitLabel}
        {status !== "sending" && <span aria-hidden="true">→</span>}
      </button>

      <div aria-live="polite">
        {status === "error" && (
          <div role="alert" className="rounded-md border border-[#f0c9c4] bg-[#fdf3f2] p-4 text-[0.9rem] leading-relaxed text-[#7a2a20]">
            Sorry, we couldn&rsquo;t send your booking just now. Please call or WhatsApp us and we&rsquo;ll book it for you.
            <span className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
              <a href={site.phoneHref} className="inline-flex items-center gap-1.5 text-[#0a5c1f] underline underline-offset-4">
                <PhoneIcon className="size-4" /> {site.phoneDisplay}
              </a>
              <a
                href={whatsappLink(site, "Hello SKV, I would like to book an e-waste pickup.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#0a5c1f] underline underline-offset-4"
              >
                <WhatsAppBrandLogo className="size-4" /> WhatsApp
              </a>
            </span>
          </div>
        )}
      </div>
    </form>
  );
}
