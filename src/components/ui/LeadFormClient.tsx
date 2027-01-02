"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { SELECT_SERVICE_EVENT } from "@/components/ui/EnquiryLink";
import { PhoneIcon } from "@/components/ui/Icons";
import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import { primaryBtn } from "@/components/ui/Section";
import { THANKS_NAME_KEY } from "@/components/thank-you/ThankYouName";
import { whatsappLink, type Contact } from "@/lib/contact";
import { detailsGiven, leadProblem, needsDetails } from "@/lib/lead-check";
import { mainServices } from "@/lib/site";

const field =
  "mt-2 w-full rounded-md border border-[#d6d3c9] bg-white px-3.5 py-3 text-[0.98rem] text-[#141414] placeholder:text-[#8f8f8f] transition-colors focus:border-[#0a5c1f] focus:ring-2 focus:ring-[#0a5c1f]/15 focus:outline-none";
const labelCls = "block font-display text-[0.78rem] font-bold tracking-[0.06em] text-[#141414] uppercase sm:text-[0.72rem]";

/** Ad pages: a larger amber button (a colour used for nothing else there), with dark text for strong contrast. */
const adBtn =
  "lp-cta relative isolate inline-flex h-14 items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#ffb81c] px-5 font-[family-name:var(--font-hero)] text-[1.08rem] font-extrabold whitespace-nowrap text-[#10231a] shadow-[0_16px_28px_-12px_rgba(160,105,0,0.8)] transition-[background-color,transform] hover:bg-[#ffa800] active:scale-[0.98] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#01341c]";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The site's one lead form: name and phone (required), a dropdown of the
 * four main services, equipment & quantity (e.g. "10 laptops") and location
 * (all optional), and a single Book Now button. Equipment goes as `message`,
 * the sheet's "Requirements" column. Submitting posts to /api/leads, which adds a row to SKV's Leads
 * sheet; the sheet's script then emails the lead to SKV
 * (google-apps-script/leads.gs). Once it is sent, the visitor goes to a
 * thank-you page: /thank-you, or /lp/thank-you from an ad page, so Google
 * Ads can count ad leads on their own.
 *
 * `defaultService` preselects a main service (a service or ad page passes
 * its own). A homepage service card's link selects its service through
 * SELECT_SERVICE_EVENT.
 */
export function LeadFormClient({
  defaultService = "",
  submitLabel = "Book Now",
  compact = false,
  quick = false,
  contact: site,
}: {
  defaultService?: string;
  /** Text on the submit button; the ad landing pages use their own. */
  submitLabel?: string;
  /**
   * Ad landing pages: name, location, phone and service must be filled (the
   * client asked for location to be compulsory; the page's own service is
   * preselected), equipment & quantity is optional except for the services
   * in lib/lead-check.ts, name and location share a row so the button stays on a phone's first screen,
   * and a sent form goes to the ads thank-you page.
   */
  compact?: boolean;
  /** Homepage first screen: name and phone, with service and location optional, in two short rows. */
  quick?: boolean;
  contact: Contact;
}) {
  const input = quick
    ? field.replace("mt-2 ", "mt-1 ").replace("px-3.5 py-3 text-[0.98rem]", "h-11 px-3 text-[1rem]")
    : compact ? field.replace("mt-2 ", "sm:mt-1 ").replace("placeholder:text-[#8f8f8f]", "placeholder:text-[#5f5f5f]").replace("px-3.5 py-3 text-[0.98rem]", "h-11 px-3 text-[1rem]") : field;
  // Ad pages on phones: the placeholders name the fields and labels are for screen readers, which keeps the button high.
  const label = compact ? `${labelCls} max-sm:sr-only` : labelCls;
  // Two fields to a row on ad pages and the homepage's first screen.
  const half = compact || quick ? "min-w-0" : undefined;
  const wide = compact ? "col-span-2" : half;
  const router = useRouter();
  // An ad page shows the form twice (first screen and pop-up), so field ids must differ.
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  // A page may pass a service's form name ("IT Asset Recovery"); the dropdown uses the main service names.
  const startService =
    mainServices.find((m) => m.name === defaultService || m.service === defaultService)?.name ?? "";
  const [service, setService] = useState<string>(startService);
  // Ad forms for these services must say what needs collecting: most of their leads were false.
  const askDetails = compact && (needsDetails(startService) || needsDetails(service));
  const clearing = service === "Office Demolition";
  /** When the visitor first touched the form; a form completed in a second or two is flagged for the team. */
  const startedAt = useRef(0);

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

  // Next.js keeps a left page in memory: without this, Back from the thank-you page shows "Sending…" for good.
  useEffect(() => () => setStatus("idle"), []);

  // "sent": the thank-you page is loading.
  const busy = status === "sending" || status === "sent";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    /** Points at the field to correct, in the browser's own message bubble; typing in it clears the message. */
    const fix = (name: string, message: string) => {
      const el = form.elements.namedItem(name);
      if (!(el instanceof HTMLInputElement)) return false;
      el.setCustomValidity(message);
      el.reportValidity();
      return true;
    };
    const problem = leadProblem(
      { name: data.name ?? "", phone: data.phone ?? "", location: data.location ?? "", message: data.message ?? "" },
      compact,
    );
    if (problem) return void fix(problem.field, problem.message);
    if (askDetails && !detailsGiven(data.message ?? "")) {
      return void fix("message", clearing ? "Please tell us what needs clearing, e.g. 20 desks" : "Please tell us what you have, e.g. 10 laptops");
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          service: service || "Not specified",
          seconds: startedAt.current ? Math.round((Date.now() - startedAt.current) / 1000) : undefined,
        }),
      });
      const out = (await res.json().catch(() => null)) as { ok?: boolean; repeat?: boolean; field?: string; error?: string } | null;
      if (res.ok && out?.ok) {
        // For Google Tag Manager: a "generate_lead" event lets an ads conversion tag count real submissions.
        const w = window as Window & { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer ?? [];
        // A repeat from the same number is one customer, so it isn't counted as another conversion.
        if (!out.repeat) w.dataLayer.push({ event: "generate_lead", lead_service: service || "Not specified", lead_page: window.location.pathname });
        // The thank-you page greets the visitor by first name; it stays in this tab only, never in the address.
        try {
          sessionStorage.setItem(THANKS_NAME_KEY, String(data.name ?? "").trim().split(/\s+/)[0] ?? "");
        } catch {
          // Storage blocked: the page thanks them without a name.
        }
        setStatus("sent");
        form.reset();
        router.push(compact && !out.repeat ? "/lp/thank-you" : "/thank-you");
      } else if (out?.field && out.error) {
        setStatus("idle");
        fix(out.field, out.error);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  // Second on ad pages (beside the name), last elsewhere.
  const locationField = (
    <div className={half}>
      <label htmlFor={`${id}-location`} className={label}>
        Location{" "}
        {compact ? (
          <span aria-hidden="true">*</span>
        ) : (
          <span className={`font-medium tracking-normal text-[#6b6b6b] normal-case ${quick ? "max-sm:sr-only" : ""}`}>(optional)</span>
        )}
      </label>
      <input
        id={`${id}-location`}
        name="location"
        required={compact}
        minLength={compact ? 2 : undefined}
        autoComplete="address-level2"
        placeholder={compact ? "Your area *" : "Area or city"}
        className={input}
      />
    </div>
  );

  return (
    <form
      onSubmit={onSubmit}
      onInput={(e) => {
        startedAt.current ||= Date.now();
        if (e.target instanceof HTMLInputElement) e.target.setCustomValidity("");
      }}
      className={compact ? "grid grid-cols-2 gap-x-2.5 gap-y-2.5 sm:gap-y-3.5" : quick ? "grid grid-cols-2 gap-x-3 gap-y-3" : "grid gap-y-5"}
    >
      {/* Spam trap: hidden from people, often filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={half}>
        <label htmlFor={`${id}-name`} className={label}>
          Name <span aria-hidden="true">*</span>
        </label>
        <input id={`${id}-name`} name="name" required minLength={2} autoComplete="name" enterKeyHint="next" placeholder={compact ? "Your name *" : undefined} className={input} />
      </div>
      {compact && locationField}
      <div className={wide}>
        <label htmlFor={`${id}-phone`} className={label}>
          {quick ? "Phone" : "Phone number"} <span aria-hidden="true">*</span>
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          // Ad pages: at least 10 digits, so a mistyped number is caught before the lead is lost.
          pattern={compact ? "\\+?(?:[\\s\\-\\(\\)]*[0-9]){10,13}\\s*" : "[0-9+\\s\\-\\(\\)]{7,}"}
          title={compact ? "Please enter your 10-digit mobile number" : "Please enter a valid phone number"}
          placeholder={compact ? "10-digit mobile number *" : undefined}
          enterKeyHint="next"
          className={input}
        />
      </div>
      <div className={wide}>
        <label htmlFor={`${id}-service`} className={label}>
          Service {compact && <span aria-hidden="true">*</span>}
        </label>
        <select
          id={`${id}-service`}
          value={service}
          onChange={(e) => setService(e.target.value)}
          required={compact}
          className={`${input} ${service ? "" : "text-[#8f8f8f]"}`}
        >
          <option value="">{quick ? "Choose one" : "Select a service"}</option>
          {mainServices.map((m) => (
            <option key={m.name} value={m.name} className="text-[#141414]">
              {m.name}
            </option>
          ))}
        </select>
      </div>
      {!quick && (
        <div className={compact ? "col-span-2" : undefined}>
          <label htmlFor={`${id}-items`} className={label}>
            {askDetails && clearing ? "What needs clearing" : "Equipment & quantity"}{" "}
            {askDetails ? <span aria-hidden="true">*</span> : <span className="font-medium tracking-normal text-[#8f8f8f] normal-case">(optional)</span>}
          </label>
          <input
            id={`${id}-items`}
            name="message"
            required={askDetails}
            maxLength={2000}
            autoComplete="off"
            enterKeyHint={compact ? "send" : undefined}
            placeholder={askDetails ? (clearing ? "What needs clearing? e.g. 20 desks *" : "Equipment, e.g. 10 laptops *") : compact ? "Equipment & quantity, e.g. 10 laptops" : "e.g. 10 laptops, 2 printers"}
            className={input}
          />
        </div>
      )}
      {!compact && locationField}

      <button type="submit" disabled={busy} className={`${compact ? `${adBtn} col-span-2 mt-1` : `${primaryBtn} ${quick ? "col-span-2 mt-1" : ""}`} w-full disabled:cursor-wait disabled:opacity-70`}>
        {busy ? "Sending…" : submitLabel}
        {!busy && <span aria-hidden="true">→</span>}
      </button>

      <div aria-live="polite" className={compact || quick ? "col-span-2 empty:hidden" : undefined}>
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
