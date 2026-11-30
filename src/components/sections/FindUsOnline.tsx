import type { ReactNode } from "react";
import { GoogleGLogo, JustdialLogo } from "@/components/ui/GoogleLogos";
import { PinIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Lede, container, sectionY } from "@/components/ui/Section";
import { branchListings } from "@/lib/site";

type Row = { key: string; area: string; detail: string; href: string };

type Platform = {
  name: string;
  intro: string;
  action: string;
  logo: ReactNode;
  rows: Row[];
};

const cityLine = (city: string, headOffice: boolean) => (headOffice ? `${city} · Head office` : city);

const platforms: Platform[] = [
  {
    name: "Google Business Profile",
    intro: "Read reviews from our customers and get directions to each branch.",
    action: "reviews on Google",
    logo: <GoogleGLogo className="size-7" />,
    rows: branchListings.map((b) => ({
      key: b.google,
      area: b.area,
      detail: cityLine(b.city, b.headOffice),
      href: b.google,
    })),
  },
  {
    name: "Justdial",
    intro: "See each branch's business listing, address and contact details.",
    action: "listing on Justdial",
    logo: <JustdialLogo className="size-12" />,
    rows: branchListings.map((b) => ({
      key: b.justdial,
      area: b.area,
      detail: cityLine(b.city, b.headOffice),
      href: b.justdial,
    })),
  },
];

/**
 * Find us online: two panels, Google Business Profile and Justdial, each
 * listing every SKV branch as its own link (data: branchListings in lib/site.ts).
 */
export function FindUsOnline() {
  return (
    <section id="find-us-online" aria-labelledby="find-us-heading" className={`bg-white ${sectionY}`}>
      <div className={container}>
        <div className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
          <Eyebrow>Find us online</Eyebrow>
          <h2
            id="find-us-heading"
            className="mt-5 font-display text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance text-[#141414]"
          >
            Listed, reviewed and <span className="text-[#0a6a22]">easy to verify</span>
          </h2>
          <Lede className="mx-auto">
            Every SKV branch is listed on Google and Justdial. Read reviews and check our details on the platforms you
            already trust before you book a pickup.
          </Lede>
        </div>

        <div className="swipe-row mx-auto mt-12 grid max-w-[64rem] gap-4 [--swipe-card:88%] md:grid-cols-2 lg:gap-6">
          {platforms.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <section
                aria-labelledby={`find-us-${i}`}
                className="h-full rounded-[1rem] border border-[#ebe8e0] bg-[#faf8f3] p-5 sm:p-7"
              >
                <header className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-[0.9rem] bg-white shadow-[0_6px_18px_-10px_rgba(0,0,0,0.35)] ring-1 ring-[#ebe8e0]">
                    {p.logo}
                  </span>
                  <div>
                    <h3 id={`find-us-${i}`} className="font-display text-[1.25rem] leading-tight font-bold text-[#141414]">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-[0.92rem] leading-[1.5] text-[#474747]">{p.intro}</p>
                  </div>
                </header>

                <ul className="mt-6 space-y-2.5">
                  {p.rows.map((r) => (
                    <li key={r.key}>
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`SKV ${r.area}, ${r.detail}: ${p.action} (opens in a new tab)`}
                        className="group flex min-h-14 items-center gap-3.5 rounded-[0.75rem] border border-[#e2dfd6] bg-white px-4 py-3 transition-colors hover:border-[#3d9f25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d9f25]"
                      >
                        {/* Same bare green pin as the homepage figures strip. */}
                        <PinIcon className="size-7 shrink-0 text-[#0a5c1f]" strokeWidth={1.25} />
                        <span className="min-w-0">
                          <span className="block font-display text-[0.98rem] leading-snug font-bold text-[#141414] group-hover:text-[#2f8a1b]">
                            {r.area}
                          </span>
                          <span className="block text-[0.82rem] text-[#5e5e5e]">{r.detail}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="ml-auto text-[#2f8a1b] transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
