import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { IconTile, type TileTone } from "@/components/ui/IconTile";
import { RecycleIcon, ShieldIcon, TruckIcon, LayersIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Heading, Lede, bg, container, sectionY } from "@/components/ui/Section";
import { serviceNames, serviceSlug } from "@/lib/site";

/** SKV's own one-line summary of its work, split into its four stages. */
const stages: {
  title: string;
  body: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  tone: TileTone;
}[] = [
  {
    title: "Collect",
    body: "Pickups planned around your quantity and timeline, from twenty laptops to a full IT floor.",
    Icon: TruckIcon,
    tone: "green",
  },
  {
    title: "Destroy the data",
    body: "Software erasure, HDD degaussing or physical destruction, chosen for each device.",
    Icon: ShieldIcon,
    tone: "blue",
  },
  {
    title: "Recover value",
    body: "Equipment that still works is wiped and resold; useful parts and materials are recovered.",
    Icon: LayersIcon,
    tone: "peach",
  },
  {
    title: "Recycle the rest",
    body: "Responsible dismantling and recycling keep hazardous components out of landfill and informal scrap.",
    Icon: RecycleIcon,
    tone: "green",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" aria-labelledby="what-we-do-heading" className={`${bg.sand} ${sectionY}`}>
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16 xl:gap-24">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <Heading id="what-we-do-heading">One partner from pickup to recycling.</Heading>
          </div>
          <Lede className="lg:mb-1">
            Every job follows the same path, with records for your files at each
            step. Tell us what you have and we&rsquo;ll plan the rest.
          </Lede>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {stages.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 80}
              className="flex flex-col rounded-[1rem] bg-white p-6 ring-1 ring-[#01341c]/5 xl:p-7"
            >
              <div className="flex items-center justify-between">
                <IconTile Icon={s.Icon} tone={s.tone} />
                <span className="font-display text-[0.8rem] font-bold tracking-[0.08em] text-[#9a9a9a] tabular-nums">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[1.2rem] leading-tight font-bold tracking-[-0.01em] text-[#141414]">
                {s.title}
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-[1.6] text-[#474747]">{s.body}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-12 border-t border-[#dcd9d0] pt-8 lg:mt-14">
          <p className="font-display text-[0.75rem] font-bold tracking-[0.08em] text-[#141414] uppercase">
            Our services
          </p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {serviceNames.map((name) => (
              <li key={name}>
                <Link
                  href={`/#service-${serviceSlug(name)}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-[#0a5c1f]/25 bg-white px-4 font-display text-[0.85rem] font-semibold text-[#0a5c1f] transition-colors hover:border-[#0a5c1f] hover:bg-[#0a5c1f] hover:text-white"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
