import Image from "next/image";
import iso9001 from "@/assets/images/cert-iso9001.webp";
import iso14001 from "@/assets/images/cert-iso14001.webp";
import r2 from "@/assets/images/cert-r2.webp";
import tnpcb from "@/assets/images/cert-tnpcb.webp";
import { RecoveryLine } from "@/components/art/RecoveryLine";
import { PhoneIcon } from "@/components/ui/Icons";
import { JumpLink } from "@/components/ui/JumpLink";
import { LeadForm } from "@/components/ui/LeadForm";
import { Arrow, container, outlineBtn } from "@/components/ui/Section";
import { getSection } from "@/lib/page-content";
import { getSettings } from "@/lib/settings";

/** Certification marks, in the order of the names in the CMS. */
const logos = [
  { src: iso9001, alt: "ISO 9001:2015 Quality Management certified company" },
  { src: iso14001, alt: "ISO 14001 Environmental Management System" },
  { src: r2, alt: "R2v3 Certified Responsible Recycling" },
  { src: tnpcb, alt: "Tamil Nadu Pollution Control Board (TNPCB)" },
];

/**
 * First screen: what SKV does and the short pickup form side by side (one
 * under the other on phones), standing on the animated "recovery line", whose
 * ground meets the light figures strip below. On phones everything is centred
 * and the certifications come before the form, so they show without scrolling. From lg up the section takes
 * the window height left by the header and the figures strip, and the scene
 * shrinks to fit it. Words come from the CMS
 * (Page "home"); a new line in the heading is a desktop line break.
 */
export async function Hero() {
  const [s, form, site] = await Promise.all([getSection("home", "home.hero"), getSection("home", "home.booking-form"), getSettings()]);
  const lines = s.heading.split(/\r?\n/);
  const marks = logos.map((l, i) => ({ ...l, name: s.items[i]?.title ?? "" }));
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden lg:flex lg:min-h-[min(calc(100svh_-_15.2rem),62rem)] lg:flex-col xl:min-h-[min(calc(100svh_-_8.5rem_-_min(5.4vw,6.5rem)),62rem)] bg-[linear-gradient(180deg,#faf8f3_0%,#f3f7ea_55%,#e3f1d8_100%)]"
    >
      <div className={`${container} grid gap-4 pt-4 md:gap-6 md:pt-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:items-center lg:grow lg:gap-14 lg:pt-5 xl:gap-20`}>
        <div className="rise max-md:text-center">
          <h1
            id="hero-heading"
            className="font-[family-name:var(--font-hero)] text-[clamp(1.4rem,6.8vw,2.6rem)] leading-[1.1] font-bold tracking-[-0.03em] text-[#141414] sm:text-[2.9rem] lg:text-[clamp(2.1rem,min(3.7vw,6.6svh),4.1rem)] lg:leading-[1.07]"
          >
            {lines.map((line, i) => (
              <span key={i}>
                {i > 0 && <br className="max-md:hidden" />}
                {i > 0 && " "}
                {line}
              </span>
            ))}{" "}
            <span className="text-[#0a6a22]">{s.highlight}</span>
          </h1>
          <p className="mt-2.5 max-w-[34rem] text-[0.92rem] leading-[1.45] text-pretty text-[#3a423d] max-md:mx-auto md:mt-5 md:text-[1.12rem] md:leading-[1.6] lg:mt-4 lg:max-w-[40rem]">{s.intro}</p>

          <div className="mt-5 flex flex-wrap gap-3 max-lg:hidden">
            <JumpLink href={s.secondaryLink} className={outlineBtn}>
              {s.secondary} <Arrow />
            </JumpLink>
            <a href={site.phoneHref} className="inline-flex h-12 items-center gap-2.5 px-3 font-display text-[1rem] font-bold text-[#0a5c1f] hover:text-[#01341c] xl:h-[3.25rem]">
              <PhoneIcon className="size-[1.1rem]" /> {site.phoneDisplay}
            </a>
          </div>

          <ul aria-label={s.eyebrow} className="mt-3.5 grid max-w-[40rem] grid-cols-4 max-md:mx-auto md:mt-6 lg:mt-5 lg:flex lg:max-w-none lg:gap-7">
            {marks.map((m, i) => (
              <li
                key={m.name}
                className={`flex items-center gap-2.5 max-lg:flex-col max-lg:gap-1 max-lg:px-1 max-lg:text-center ${i > 0 ? "max-lg:border-l max-lg:border-[#01341c]/12" : ""}`}
              >
                <Image src={m.src} alt={m.alt} sizes="96px" loading="eager" className="h-10 w-auto object-contain md:h-12" />
                <span className="font-display text-[0.74rem] leading-tight font-bold text-[#141414] md:text-[0.82rem] lg:max-xl:sr-only">{m.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rise relative rounded-[1.25rem] bg-white p-4 shadow-[0_34px_70px_-38px_rgba(1,52,28,0.55)] ring-1 ring-[#01341c]/8 sm:p-6 xl:p-7"
          style={{ "--delay": "120ms" } as React.CSSProperties}
        >
          <h2 className="font-display text-[1.25rem] leading-tight font-extrabold tracking-[-0.015em] text-[#141414] sm:text-[1.5rem]">{form.heading}</h2>
          <p className="mt-1 mb-2.5 text-[0.85rem] leading-[1.4] text-balance text-[#474747] sm:mb-5 sm:text-[0.95rem]">{form.intro}</p>
          <LeadForm quick submitLabel={s.button} />
        </div>
      </div>

      <RecoveryLine className="mt-3 lg:relative lg:mt-2 lg:max-h-[18.05vw] lg:min-h-[8.5rem] lg:w-full lg:shrink-0 lg:grow-[999] lg:basis-[8.5rem]" />
    </section>
  );
}
