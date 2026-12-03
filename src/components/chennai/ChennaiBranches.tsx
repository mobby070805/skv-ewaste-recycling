"use client";

import { useState } from "react";
import type { Branch } from "@/lib/chennai";

/** The homepage's display face, as in every section below its hero. */
const hero = "font-display";

const embedSrc = (q: string) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=14&output=embed`;
const openHref = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/**
 * Our branches in Chennai: a card per branch on the left (selecting one moves
 * the map), the embedded Google map on the right. The map is lazy-loaded.
 */
export function ChennaiBranches({ title, intro, branches }: { title: string; intro: string; branches: Branch[] }) {
  const [active, setActive] = useState(0);
  const office = branches[active];

  return (
    <section id="branches" aria-labelledby="branches-heading" className="border-y border-[#ebe8e0] bg-[#f8f7f2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[95rem] px-5 sm:px-8 md:px-10 lg:w-[92%] lg:px-0 2xl:w-[90%]">
        <h2
          id="branches-heading"
          className={`${hero} text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance text-[#141414]`}
        >
          {title}
        </h2>
        <p className="mt-4 text-[1rem] leading-[1.65] text-[#474747] sm:text-[1.06rem]">
          {intro}
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-5">
          <ul className="flex flex-col gap-4">
            {branches.map((b, i) => {
              const selected = i === active;
              return (
                <li
                  key={b.street}
                  className={`group rounded-[0.9rem] border bg-white transition-colors ${
                    selected
                      ? "border-[#3d9f25] shadow-[0_0_0_1px_#3d9f25]"
                      : "border-[#e6e4dc] hover:border-[#3d9f25]/60 hover:bg-[#fbfdf9]"
                  }`}
                >
                  {/* The name and address are one button, so a click anywhere on them selects the branch. */}
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-controls="branch-map"
                    onClick={() => setActive(i)}
                    className="block w-full cursor-pointer rounded-t-[0.9rem] px-5 pt-5 text-left select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d9f25] sm:px-6 sm:pt-6"
                  >
                    <span className={`${hero} block text-[1.08rem] font-bold text-[#141414] group-hover:text-[#1f6b2a]`}>
                      {b.label}
                    </span>
                    <span className="mt-2 block text-[0.93rem] leading-[1.6] text-[#474747]">{b.lines.join(" ")}</span>
                    <span className="sr-only"> — show on map</span>
                  </button>
                  <div className="px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
                    <a
                      href={openHref(b.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${hero} inline-block text-[0.88rem] font-bold text-[#1f6b2a] underline underline-offset-2 hover:text-[#141414]`}
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>

          <div
            id="branch-map"
            className="relative min-h-[18rem] overflow-hidden rounded-[0.9rem] border border-[#e6e4dc] bg-[#e9efe4] lg:min-h-full"
          >
            <iframe
              key={office.street}
              title={`Map: SKV branch, ${office.area}, Chennai`}
              src={embedSrc(office.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
