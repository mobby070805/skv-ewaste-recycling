import Image from "next/image";
import Link from "next/link";
import degaussingMachine from "@/assets/images/lp-tn-hdd-degaussing.webp";
import officeCrew from "@/assets/images/lp-tn-office-demolition.webp";
import pickupCrew from "@/assets/images/pickup-truck.webp";
import palletsTruck from "@/assets/images/process-step-1.webp";
import { KeepHyphenated } from "@/components/ui/KeepHyphenated";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Heading, container, sectionY } from "@/components/ui/Section";
import { getSection, withBreaks } from "@/lib/page-content";
import { isLive } from "@/lib/pages";
import { mainServices } from "@/lib/site";

/** Photo and place in the grid for each main service, in mainServices order (P1–P4). Words come from the CMS. */
const wide = { photo: "xl:w-[54%]", span: "lg:col-span-7", tint: "bg-[#e6f3dd]", sizes: "(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 90vw" };
const narrow = { photo: "xl:w-[45%]", span: "lg:col-span-5", tint: "bg-[#f1efe7]", sizes: "(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 90vw" };
const looks = [
  { ...wide, photo: "xl:w-[49%]", image: pickupCrew, fit: "object-cover object-bottom", alt: "Pickup crew loading old computers and screens into an e-waste truck and collection bin" },
  { ...narrow, image: palletsTruck, fit: "object-cover object-[20%_50%]", alt: "SKV E-Waste truck beside pallets of wrapped office computers" },
  { ...narrow, image: degaussingMachine, fit: "object-cover object-[88%_50%]", alt: "Hard disk degaussing machine with a drive inside and a data destruction certificate" },
  { ...wide, image: officeCrew, fit: "object-cover object-[35%_50%]", alt: "Crew in hard hats taking down office partitions beside cleared computers and cabling" },
];

const linkCls =
  "mt-auto inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap pt-4 font-display text-[0.95rem] font-bold text-[#0a5c1f] after:absolute after:inset-0 after:rounded-[1.4rem] hover:text-[#01341c]";

/** The four main services as large photo panels; the whole panel is the link. */
export async function CoreServices() {
  const s = await getSection("home", "home.core-services");
  return (
    <section id="services" aria-labelledby="services-heading" className={`bg-white ${sectionY}`}>
      <div className={container}>
        <Eyebrow>{s.eyebrow}</Eyebrow>
        <Heading id="services-heading">{withBreaks(s.heading)}</Heading>

        <ul className="swipe-row relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {mainServices.map((m, i) => {
            const { image, alt, fit, photo, sizes, span, tint } = looks[i];
            const name = s.items[i]?.title || m.name;
            return (
              <Reveal as="li" key={m.name} delay={(i % 2) * 90} className={span}>
                <article
                  id={`service-${m.anchor}`}
                  className={`group relative flex h-full scroll-mt-32 flex-col overflow-hidden rounded-[1.4rem] ${tint} transition-shadow duration-300 hover:shadow-[0_30px_60px_-36px_rgba(1,52,28,0.6)] lg:min-h-[clamp(15.5rem,17.2vw,20rem)] lg:flex-row-reverse lg:items-stretch`}
                >
                  <div className={`relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:w-[42%] lg:shrink-0 ${photo}`}>
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      placeholder="blur"
                      sizes={sizes}
                      className={`${fit} transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 lg:p-6 lg:pr-4">
                    <h3 className="font-display text-[1.3rem] leading-[1.15] font-extrabold tracking-[-0.015em] text-balance text-[#141414] xl:text-[1.5rem]">
                      <KeepHyphenated text={name} />
                    </h3>
                    <p className="mt-2.5 text-[0.97rem] leading-[1.55] text-[#3a423d]">{s.items[i]?.body}</p>
                    {isLive(m.path) ? (
                      <Link href={m.path} aria-label={`Explore service — ${name}`} className={linkCls}>
                        {s.button} <Go />
                      </Link>
                    ) : (
                      <EnquiryLink service={m.service} ariaLabel={`Enquire — ${name}`} className={linkCls}>
                        {s.button} <Go />
                      </EnquiryLink>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const Go = () => (
  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[#0a5c1f] text-white transition-transform duration-300 group-hover:translate-x-1">
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
    </svg>
  </span>
);
