import Image from "next/image";
import photo from "@/assets/images/founder-venkatesh-elumalai.webp";
import { LinkedInBrandLogo } from "@/components/ui/BrandLogos";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Heading, container, sectionY } from "@/components/ui/Section";
import { founder, site } from "@/lib/site";

/** Founder photo, for the About page's structured data. */
export const founderPhoto = photo;

/**
 * The founder: photo, role and LinkedIn profile (lib/site.ts `founder`).
 * The text sticks to his LinkedIn details and facts SKV has published.
 */
export function Founder() {
  return (
    <section id="founder" aria-labelledby="founder-heading" className={`bg-white ${sectionY}`}>
      <div className={`${container} grid items-center gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16 xl:gap-24`}>
        {/* On phones the heading comes first, then this card. */}
        <Reveal className="relative order-2 overflow-hidden rounded-[1.25rem] bg-[#01341c] p-8 text-white sm:p-10 lg:order-1">
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-16 size-60 rounded-full bg-[radial-gradient(circle,rgba(91,189,60,0.35),transparent_70%)]"
          />
          <div className="relative size-36 rounded-full bg-gradient-to-br from-[#5fa94a] to-[#3d9f25] p-1 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)] sm:size-40">
            <Image
              src={photo}
              alt={`${founder.name}, ${founder.role} of ${site.name}`}
              sizes="160px"
              className="size-full rounded-full object-cover"
            />
          </div>
          <p className="relative mt-7 font-display text-[1.6rem] leading-tight font-extrabold tracking-[-0.015em] sm:text-[1.8rem]">
            {founder.name}
          </p>
          <p className="relative mt-1.5 text-[0.98rem] text-white/80">
            {founder.role}, {site.legalName}
          </p>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Eyebrow>Our founder</Eyebrow>
          <Heading id="founder-heading">
            The person behind <span className="text-[#0a6a22]">SKV.</span>
          </Heading>
          <div className="mt-6 max-w-[40rem] space-y-4 text-[clamp(1rem,0.95rem+0.25vw,1.12rem)] leading-[1.7] text-[#474747]">
            <p>
              {site.legalName} was founded by <strong className="font-semibold text-[#141414]">{founder.name}</strong>,
              who has led it as {founder.role} since {founder.since}.
            </p>
            <p>
              Under his leadership, SKV has offices in Chennai (Ambattur, Arumbakkam, Taramani) and Mumbai
              (Andheri West). It is TNPCB-authorised and certified to R2, ISO 14001 and ISO 9001.
            </p>
          </div>
          <a
            href={founder.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex max-w-full items-center gap-3 rounded-[0.9rem] border border-[#e2dfd6] bg-[#faf8f3] py-2.5 pr-5 pl-2.5 transition-colors hover:border-[#0A66C2]"
          >
            <LinkedInBrandLogo className="size-10 shrink-0" />
            <span className="min-w-0">
              <span className="block font-display text-[0.95rem] font-bold text-[#141414] group-hover:text-[#0A66C2]">
                Follow {founder.name.split(" ")[0]} on LinkedIn
              </span>
              <span className="block truncate text-[0.82rem] text-[#5e5e5e]">{founder.name} · {founder.role}</span>
            </span>
            <span aria-hidden="true" className="ml-2 text-[#0A66C2] transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
