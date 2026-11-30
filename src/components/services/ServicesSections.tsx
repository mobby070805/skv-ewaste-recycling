import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import laptops from "@/assets/images/handle-laptops.webp";
import workstations from "@/assets/images/itam-workstations.webp";
import boards from "@/assets/images/ops-boards.webp";
import hdd from "@/assets/images/service-hdd.webp";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { CheckCircleIcon, PhoneIcon } from "@/components/ui/Icons";
import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import { LeadForm } from "@/components/ui/LeadForm";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, bg, container, sectionY } from "@/components/ui/Section";
import { isLive } from "@/lib/pages";
import { mainServices, site, whatsappHref } from "@/lib/site";

/**
 * Services page: the four main services (mainServices, P1–P4 order) as large
 * cards, then a help section with the lead form. Copy is this page's own:
 * do not reuse the homepage card text or the service pages' wording.
 */

type ServiceName = (typeof mainServices)[number]["name"];

const details: Record<
  ServiceName,
  { audience: string; body: string; points: readonly string[]; image: StaticImageData; alt: string }
> = {
  "E-Waste Recycling": {
    audience: "For homes, shops and small offices",
    body: "Bring us old computers, phones, appliances, batteries and wiring. After a quick inspection we agree a price, then our team picks everything up from your home or shop.",
    points: ["Free inspection before pickup", "Payment for items with resale value", "Recycling certificate with every pickup"],
    image: boards,
    alt: "Sorted circuit boards recovered from old electronics",
  },
  "Corporate E-Waste Recycling": {
    audience: "For businesses and institutions",
    body: "Retire laptops, servers and office IT in bulk, from one floor or several sites, with the data destroyed and the paperwork ready for your auditors.",
    points: ["Multi-site collection planning", "Blancco erasure, degaussing or shredding", "Erasure reports for every device"],
    image: laptops,
    alt: "Stack of retired company laptops awaiting secure disposal",
  },
  "Hard Disk Degaussing": {
    audience: "For drives that hold sensitive data",
    body: "A powerful magnetic field scrambles everything stored on hard drives and other magnetic media, so nothing can be recovered before the drive is recycled.",
    points: ["Drives verified before erasure", "Documented destruction for your records", "Best for drives being retired"],
    image: hdd,
    alt: "Open hard disk drive showing its platter and read arm",
  },
  "Office Demolition": {
    audience: "For offices closing, moving or refitting",
    body: "We clear desks, glass partitions, false ceilings, network wiring and floor coverings, then route the computers and other hardware to proper recycling.",
    points: ["Interiors and IT cleared in one job", "Work scheduled around your move", "Eco-friendly disposal of the debris"],
    image: workstations,
    alt: "Open-plan office floor of workstations ready to be cleared",
  },
};

export function ServicesHero() {
  return (
    <section aria-labelledby="services-page-heading" className={`${bg.ivory} pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-14`}>
      <div className={container}>
        <nav aria-label="Breadcrumb" className="font-display text-[0.8rem] font-semibold text-[#5e5e5e]">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#2f8a1b]">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a3a3a3]">
              /
            </li>
            <li aria-current="page" className="text-[#141414]">
              Services
            </li>
          </ol>
        </nav>
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Our services</Eyebrow>
            <h1
              id="services-page-heading"
              className="mt-6 font-display text-[clamp(2.2rem,1.3rem+3vw,4rem)] leading-[1.05] font-[760] tracking-[-0.02em] text-balance text-[#141414]"
            >
              Four ways we take <span className="text-[#0a6a22]">{"e‑waste off your hands."}</span>
            </h1>
          </div>
          <p className="max-w-[34rem] text-[clamp(1.02rem,0.95rem+0.3vw,1.14rem)] leading-[1.7] text-[#2b2b2b] lg:mb-1">
            Whether it is a single old laptop or a whole office floor, pick the service that matches the job. Each
            one is run by our own team from our Chennai and Mumbai branches.
          </p>
        </div>
      </div>
    </section>
  );
}

const ctaCls =
  "group/cta inline-flex h-11 items-center gap-2 rounded-lg bg-[#3d9f25] px-5 font-display text-[0.8rem] font-bold tracking-[0.03em] text-white uppercase shadow-[0_10px_22px_-14px_rgba(1,52,28,0.9)] transition-colors hover:bg-[#2f8a1b]";

export function ServicesGrid() {
  return (
    <section aria-label="Our four main services" className={`${bg.ivory} pb-16 sm:pb-20 lg:pb-24`}>
      <ul className={`${container} grid gap-5 lg:grid-cols-2 lg:gap-6`}>
        {mainServices.map((m, i) => {
          const d = details[m.name];
          const live = isLive(m.path);
          return (
            <Reveal as="li" key={m.name} delay={(i % 2) * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.1rem] border border-[#e6e3da] bg-white shadow-[0_2px_10px_-6px_rgba(1,52,28,0.12)] transition-shadow duration-300 hover:shadow-[0_28px_56px_-32px_rgba(1,52,28,0.45)] sm:flex-row">
                <div className="relative aspect-[16/9] shrink-0 overflow-hidden sm:aspect-auto sm:w-[42%]">
                  <Image
                    src={d.image}
                    alt={d.alt}
                    fill
                    placeholder="blur"
                    // From 640px the photo is cropped to fill a tall box, so it must be wide enough to cover the box's height.
                    sizes="(min-width: 640px) 820px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 font-display text-[0.72rem] font-bold text-[#141414] tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="font-display text-[0.7rem] font-bold tracking-[0.08em] text-[#2f8a1b] uppercase">{d.audience}</p>
                  <h2 className="mt-2 font-display text-[1.45rem] leading-tight font-extrabold tracking-[-0.015em] text-[#141414]">
                    {m.name}
                  </h2>
                  <p className="mt-3 text-[0.96rem] leading-[1.6] text-[#474747]">{d.body}</p>
                  <ul className="mt-4 space-y-2">
                    {d.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[0.92rem] text-[#2b2b2b]">
                        <CheckCircleIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#3d9f25]" strokeWidth={2} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    {/* The service's own page once it is live; until then, this page's form with the service chosen. */}
                    {live ? (
                      <Link href={m.path} className={ctaCls}>
                        Explore service
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-0.5">
                          →
                        </span>
                        <span className="sr-only">: {m.name}</span>
                      </Link>
                    ) : (
                      <EnquiryLink href="#enquiry" service={m.name} ariaLabel={`Enquire about ${m.name}`} className={ctaCls}>
                        Enquire now
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-0.5">
                          →
                        </span>
                      </EnquiryLink>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

/** "Not sure which one?" help beside the lead form. */
export function ServicesHelp() {
  return (
    <section aria-labelledby="services-help-heading" className={`bg-[#1f4d2c] text-white ${sectionY}`}>
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <h2
            id="services-help-heading"
            className="font-display text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance"
          >
            Not sure which service fits?
          </h2>
          <p className="mt-4 max-w-[32rem] text-[1.02rem] leading-[1.65] text-white/80">
            Leave your number and tell us roughly what you have. We&rsquo;ll point you to the right service, or
            combine them into one pickup.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-display text-[0.98rem] font-bold">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-[#b9e3a7]">
              <PhoneIcon className="size-4" /> {site.phoneDisplay}
            </a>
            <a
              href={whatsappHref("Hello SKV, I'm not sure which service I need.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-[#b9e3a7]"
            >
              <WhatsAppBrandLogo className="size-4" /> WhatsApp
            </a>
          </p>
        </div>
        <div id="enquiry" className="scroll-mt-28 rounded-[1rem] bg-white p-6 text-[#141414] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-8">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
