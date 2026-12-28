"use client";

import { useEffect, useState } from "react";
import { JumpLink } from "@/components/ui/JumpLink";

/**
 * "In this page" list for a guide. Highlights the section being read and can
 * be folded away; it starts closed. Two copies run on a page (phones above the article, desktop
 * in the sidebar); each watches the headings on its own.
 */
export function GuideToc({ items }: { items: { id: string; title: string }[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter((h): h is HTMLElement => h !== null);
    const update = () => {
      // The last heading that has scrolled above a line a third of the way down the screen.
      const line = window.innerHeight * 0.33;
      let current = items[0]?.id;
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label="In this page" className="rounded-[1rem] border border-[#e6e3da] bg-white">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left font-display text-[0.95rem] font-bold text-[#141414]"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 text-[#141414]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />
        </svg>
        In this page
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`ml-auto size-5 transition-transform duration-300 ${open ? "" : "rotate-180"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 15 6-6 6 6" />
        </svg>
      </button>
      {open && (
        <ol className="space-y-1 px-5 pb-5">
          {items.map((i) => {
            const on = i.id === active;
            return (
              <li key={i.id}>
                <JumpLink contents
                  href={`#${i.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`block border-l-2 py-1.5 pl-3 text-[0.9rem] leading-snug transition-colors ${
                    on ? "border-[#3d9f25] font-semibold text-[#2f8a1b]" : "border-transparent text-[#474747] hover:text-[#141414]"
                  }`}
                >
                  {i.title}
                </JumpLink>
              </li>
            );
          })}
        </ol>
      )}
    </nav>
  );
}

/** Copies the page address; says so for two seconds. */
export function CopyLinkButton({ url, className }: { url: string; className: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={copied ? "Link copied" : "Copy link"}
      title={copied ? "Link copied" : "Copy link"}
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // Clipboard blocked: nothing to do.
        }
      }}
    >
      {copied ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[1.1rem] text-[#2f8a1b]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12 5 5 9-10" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[1.1rem]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
        </svg>
      )}
    </button>
  );
}
