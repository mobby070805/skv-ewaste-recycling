import type { ComponentType, SVGProps } from "react";
import { IconTile, type TileTone } from "@/components/ui/IconTile";
import {
  ChipIcon,
  LaptopIcon,
  PrinterIcon,
  RackIcon,
  RouterIcon,
  ServerIcon,
} from "@/components/ui/Icons";
import {
  Arrow,
  Eyebrow,
  Heading,
  Lede,
  bg,
  container,
  primaryBtn,
  sectionY,
} from "@/components/ui/Section";
import { getSection } from "@/lib/page-content";
import { JumpLink } from "@/components/ui/JumpLink";

/** Icon and colour for each card, in order; the card words come from the CMS. */
const looks: { Icon: ComponentType<SVGProps<SVGSVGElement>>; tone: TileTone }[] = [
  { Icon: LaptopIcon, tone: "blue" },
  { Icon: ServerIcon, tone: "teal" },
  { Icon: RouterIcon, tone: "purple" },
  { Icon: PrinterIcon, tone: "peach" },
  { Icon: ChipIcon, tone: "green" },
  { Icon: RackIcon, tone: "yellow" },
];

export async function WhatWeRecycle() {
  const s = await getSection("home", "home.what-we-recycle");
  const items = s.items.map((it, i) => ({ ...it, ...looks[i % looks.length] }));
  const lines = s.heading.split("\n");
  return (
    <section
      id="what-we-recycle"
      aria-labelledby="recycle-heading"
      className={`${bg.ivory} ${sectionY}`}
    >
      <div className={container}>
        <div>
          <div>
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <Heading id="recycle-heading">
              {lines.map((line, i) => (
                <span key={i}>
                  {i > 0 && <br className="hidden sm:block" />}
                  {i > 0 && " "}
                  {line}
                </span>
              ))}
            </Heading>
            <Lede>
              {s.intro}
            </Lede>
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-3 lg:gap-5">
          {items.map((it) => (
            <li
              key={it.title}
              className="group flex flex-col rounded-[1rem] border border-[#ebe8e0] bg-white p-4 sm:p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#d9e7d2] hover:shadow-[0_24px_44px_-30px_rgba(1,52,28,0.4)] lg:p-7"
            >
              <IconTile Icon={it.Icon} tone={it.tone} />
              <div>
                <h3 className="mt-3.5 font-display text-[0.98rem] leading-snug sm:mt-6 sm:text-[1.12rem] font-bold tracking-[-0.01em] text-[#141414] xl:text-[1.2rem]">
                  {it.title}
                </h3>
                <p className="mt-1.5 text-[0.82rem] leading-[1.5] text-[#474747] sm:mt-2 sm:text-[0.94rem] sm:leading-[1.6]">
                  {it.body}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Phones: centred under the centred heading. */}
        <div className="mt-10 max-md:flex max-md:justify-center lg:mt-12">
          <JumpLink href={s.buttonLink} className={primaryBtn}>
            {s.button} <Arrow />
          </JumpLink>
        </div>
      </div>
    </section>
  );
}
