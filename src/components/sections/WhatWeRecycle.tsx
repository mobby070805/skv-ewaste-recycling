import type { ComponentType, SVGProps } from "react";
import boards from "@/assets/images/banner-recycling.webp";
import dismantling from "@/assets/images/gallery-dismantling.webp";
import collection from "@/assets/images/hero-ewaste-scrap.webp";
import drive from "@/assets/images/service-hdd.webp";
import copper from "@/assets/images/sustain-copper.webp";
import { IconTile } from "@/components/ui/IconTile";
import { ChipIcon, LaptopIcon, PrinterIcon, RackIcon, RouterIcon, ServerIcon } from "@/components/ui/Icons";
import { JumpLink } from "@/components/ui/JumpLink";
import { RecoverySlider, type Slide } from "@/components/ui/RecoverySlider";
import { Arrow, Eyebrow, Heading, Lede, bg, container, primaryBtn, sectionY } from "@/components/ui/Section";
import { getSection } from "@/lib/page-content";

/** Icon for each kind of equipment, in order; the words come from the CMS. */
const icons: ComponentType<SVGProps<SVGSVGElement>>[] = [LaptopIcon, ServerIcon, RouterIcon, PrinterIcon, ChipIcon, RackIcon];

/** Photos stay in code; their captions come from the CMS ("home.recycling"), in this order. */
const photos: Omit<Slide, "caption">[] = [
  { image: boards, alt: "Pile of retired circuit boards and graphics cards collected for recycling" },
  { image: collection, alt: "Old monitors and computer hardware gathered for recycling", position: "50% 45%" },
  { image: dismantling, alt: "Hard disk drive taken apart into its casing, platter, circuit board and screws" },
  { image: drive, alt: "Opened hard disk drive showing the platter and actuator arm", position: "55% 50%" },
  { image: copper, alt: "Stacks of recovered copper ready for reuse", position: "40% 60%" },
];

/** What goes in (six kinds of equipment) beside what comes out (the recovery photos). */
export async function WhatWeRecycle() {
  const [s, out] = await Promise.all([getSection("home", "home.what-we-recycle"), getSection("home", "home.recycling")]);
  const slides: Slide[] = photos.map((p, i) => ({ ...p, caption: out.items[i]?.title ?? "" }));
  return (
    <section id="what-we-recycle" aria-labelledby="recycle-heading" className={`${bg.sand} ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14 xl:gap-20`}>
        <div>
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <Heading id="recycle-heading">{s.heading.replace(/\n/g, " ")}</Heading>
          <Lede>{s.intro}</Lede>

          <ul className="mt-6 grid grid-cols-2 gap-3">
            {s.items.map((it, i) => (
              <li key={it.title} className="flex gap-4 rounded-[1rem] border border-[#e6e3da] bg-white p-4 max-sm:flex-col max-sm:gap-3">
                <IconTile Icon={icons[i % icons.length]} tone="green" size="sm" />
                <div>
                  <h3 className="font-display text-[0.98rem] leading-snug font-bold text-[#141414] xl:text-[1.06rem]">{it.title}</h3>
                  <p className="mt-1 text-[0.85rem] leading-[1.45] text-[#474747] xl:text-[0.92rem]">{it.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 max-md:flex max-md:justify-center">
            <JumpLink href={s.buttonLink} className={primaryBtn}>
              {s.button} <Arrow />
            </JumpLink>
          </div>
        </div>

        <div id="recycling" className="relative isolate min-h-[27rem] scroll-mt-28 overflow-hidden rounded-[1.4rem] bg-[#01341c] text-white">
          <RecoverySlider slides={slides} className="absolute! inset-0 z-0" />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[4] bg-linear-to-b from-[#01341c] via-[#01341c]/80 to-transparent p-6 pb-20 sm:p-8 sm:pb-24">
            <h3 className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.3rem)] leading-[1.1] font-extrabold tracking-[-0.02em]">
              {out.heading} <span className="text-[#a6dd86]">{out.highlight}</span>
            </h3>
            <p className="mt-3 max-w-[27rem] text-[0.98rem] leading-[1.6] text-white/85">{out.intro}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
