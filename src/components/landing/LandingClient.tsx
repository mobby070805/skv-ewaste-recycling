"use client";

import { useEffect, useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Phones and tablets: a bar fixed to the bottom with Call, WhatsApp and Free
 * quote, so a way to act is always one tap away. It hides while the hero's
 * own buttons (#lp-hero-cta) are on screen, where it would only repeat them.
 * "Free quote" opens the quote pop-up (QuoteDialog).
 */
export function LandingActionBar({
  phoneHref,
  whatsappHref,
  quoteLabel,
}: {
  phoneHref: string;
  whatsappHref: string;
  quoteLabel: string;
}) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = ["lp-hero-cta"].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const inView = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inView.add(e.target);
          else inView.delete(e.target);
        }
        setHidden(inView.size > 0);
      },
      { threshold: 0.25 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const btn =
    "flex h-12 items-center justify-center gap-2 rounded-xl font-[family-name:var(--font-hero)] text-[0.82rem] font-bold transition-transform active:scale-[0.97]";

  return (
    <div
      inert={hidden}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-[#e4e1d8] bg-white/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_rgba(1,52,28,0.45)] backdrop-blur transition-transform duration-300 lg:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto grid max-w-[34rem] grid-cols-[1fr_1fr_1.45fr] gap-2">
        <a href={phoneHref} className={`${btn} border-[1.5px] border-[#0a5c1f] text-[#0a5c1f]`}>
          <PhoneIcon className="size-[1.1rem]" strokeWidth={2} /> Call
        </a>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#25D366] text-white`}>
          <WhatsAppIcon className="size-[1.15rem]" /> WhatsApp
        </a>
        <a href="#quote" className={`${btn} bg-[#3d9f25] text-white shadow-[0_10px_20px_-12px_rgba(1,52,28,0.9)]`}>
          {quoteLabel} <span aria-hidden="true">→</span>
        </a>
      </div>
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
