"use client";

import { useEffect, useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { JumpLink } from "@/components/ui/JumpLink";

/**
 * Ways to get in touch that stay on screen. Phones: a bar along the bottom,
 * in thumb reach, with Call and WhatsApp from the first moment; a Free Quote
 * button joins them once the first-screen form (#lp-hero-form) is scrolled
 * past. Wider screens: floating Call and WhatsApp buttons, also from then on.
 */
export function LandingContactBar({ phoneHref, phoneDisplay, whatsappHref }: { phoneHref: string; phoneDisplay: string; whatsappHref: string }) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const form = document.getElementById("lp-hero-form");
    if (!form) return;
    const seen = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0), {
      // The sticky header hides the top strip, so count the form as gone once only its foot is left.
      rootMargin: "-120px 0px 0px 0px",
    });
    seen.observe(form);
    return () => seen.disconnect();
  }, []);

  const item =
    "flex h-12 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl px-1 font-[family-name:var(--font-hero)] text-[0.82rem] font-bold whitespace-nowrap active:scale-[0.98]";
  const fab =
    "grid size-14 place-items-center rounded-full text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0a5c1f]";

  return (
    <>
      <nav
        aria-label="Contact SKV"
        className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-[#e2dfd6] bg-white px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-18px_rgba(1,52,28,0.55)] md:hidden"
      >
        <a href={phoneHref} data-lp-place="bar" aria-label={`Call now: ${phoneDisplay}`} className={`${item} ${past ? "max-w-[5.5rem]" : ""} border-[1.5px] border-[#0a5c1f] text-[#0a5c1f]`}>
          <PhoneIcon className="size-[1.1rem] shrink-0" strokeWidth={2} /> Call
        </a>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" data-lp-place="bar" className={`${item} border-[1.5px] border-[#0a5c1f] text-[#0a5c1f]`}>
          <WhatsAppIcon className="size-5 shrink-0" /> WhatsApp
        </a>
        {past && (
          <JumpLink href="#quote" className={`${item} flex-[1.25] bg-[#ffb81c] text-[#10231a]`}>
            Free Quote
          </JumpLink>
        )}
      </nav>

      <div
        inert={!past}
        className={`fixed right-6 bottom-6 z-40 flex flex-col gap-3 transition-[transform,opacity] duration-500 max-md:hidden ${
          past ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <a href={phoneHref} data-lp-place="floating" aria-label={`Call now: ${phoneDisplay}`} className={`${fab} bg-[#3d9f25]`}>
          <PhoneIcon className="size-6" />
        </a>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" data-lp-place="floating" aria-label="Chat on WhatsApp" className={`${fab} bg-[#25D366]`}>
          <WhatsAppIcon className="size-7" />
        </a>
      </div>
    </>
  );
}

/**
 * Reports taps on the call and WhatsApp links to Google Tag Manager
 * ("lp_call_click", "lp_whatsapp_click"), so leads that skip the form can be
 * counted too. Sent forms already report "generate_lead" (LeadFormClient).
 */
export function LandingTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="tel:"], a[href^="https://wa.me/"]');
      if (!link) return;
      const w = window as Window & { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer ?? [];
      w.dataLayer.push({
        event: link.protocol === "tel:" ? "lp_call_click" : "lp_whatsapp_click",
        lead_page: window.location.pathname,
        lead_place: link.dataset.lpPlace ?? "page",
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

/** Adds a shadow under the sticky header once the page has scrolled. */
export function LandingHeaderShadow() {
  useEffect(() => {
    const header = document.getElementById("lp-header");
    if (!header) return;
    const onScroll = () => header.toggleAttribute("data-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
}
