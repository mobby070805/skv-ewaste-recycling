"use client";

import { useState, type ReactNode } from "react";

/** Second column of questions: always shown beside the first on desktop, opened with the arrow on phones. */
export function MoreFaqs({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div id="more-faqs" className={`space-y-3 ${open ? "max-lg:mt-3" : "max-lg:hidden"}`}>
        {children}
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="more-faqs"
        aria-label={open ? "Show fewer questions" : "Show more questions"}
        onClick={() => setOpen((v) => !v)}
        className="mx-auto mt-5 grid size-12 place-items-center rounded-full border-[1.5px] border-[#0a5c1f] bg-white text-[#0a5c1f] lg:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 6 8 10.5 12.5 6" />
        </svg>
      </button>
    </>
  );
}
