"use client";

import { useEffect, useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Floating Call and WhatsApp buttons, bottom right, on every screen size.
 * They appear once the hero's own buttons (#lp-hero-cta) are scrolled past,
 * where they would only repeat them.
 */
export function LandingFloaters({ phoneHref, phoneDisplay, whatsappHref }: { phoneHref: string; phoneDisplay: string; whatsappHref: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("lp-hero-cta");
    if (!hero) return;
    const onScroll = () => setShow(hero.getBoundingClientRect().bottom < 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const fab =
    "grid size-14 place-items-center rounded-full text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0a5c1f]";

  return (
    <div
      inert={!show}
      className={`fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex flex-col gap-3 transition-[transform,opacity] duration-500 sm:right-6 sm:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a href={phoneHref} aria-label={`Call now: ${phoneDisplay}`} className={`${fab} bg-[#3d9f25]`}>
        <PhoneIcon className="size-6" />
      </a>
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`${fab} bg-[#25D366]`}>
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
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
