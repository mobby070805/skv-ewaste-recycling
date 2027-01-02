import { HubScene } from "@/components/art/scenes";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import corporateSorting from "@/assets/images/card-corporate-sorting.webp";
import degaussingDrive from "@/assets/images/card-degaussing-drive.webp";
// A larger copy of the homepage photo, so it stays sharp when cropped to the tall card box.
import ewasteSorting from "@/assets/images/svc-card-ewaste-sorting.webp";
import officeClearance from "@/assets/images/card-office-clearance.webp";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { CheckCircleIcon, PhoneIcon } from "@/components/ui/Icons";
import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import { LeadForm } from "@/components/ui/LeadForm";
import { RackBackdrop } from "@/components/ui/RackBackdrop";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow, Eyebrow, Heading, Lede, container, outlineBtn, primaryBtn, sectionY } from "@/components/ui/Section";
import { isLive } from "@/lib/pages";
import { getSection, paragraphs } from "@/lib/page-content";
import { getSettings, whatsappLink } from "@/lib/settings";
import { mainServices } from "@/lib/site";

/**
 * Services page: the four main services (mainServices, P1–P4 order) as large
 * cards, then a help section with the lead form. Copy is this page's own:
 * do not reuse the homepage card text or the service pages' wording.
 */

type ServiceName = (typeof mainServices)[number]["name"];

const details: Record<
  ServiceName,
  { image: StaticImageData; alt: string; focus: string }
> = {
  "E-Waste Recycling": {
    image: ewasteSorting,
    alt: "Workers sorting circuit boards and old electronics on a recycling line",
    focus: "object-[22%_50%]",
  },
  "Corporate E-Waste Recycling": {
    image: corporateSorting,
    alt: "Crates of retired company laptops and IT being sorted at a recycling yard",
    focus: "object-[50%_45%]",
  },
  "Hard Disk Degaussing": {
    image: degaussingDrive,
    alt: "Technician handling an opened hard disk drive before data destruction",
    focus: "object-[55%_50%]",
  },
  "Office Demolition": {
    image: officeClearance,
    alt: "Untidy office floor of old desks, monitors and chairs due for clearance",
    focus: "object-[50%_50%]",
  },
};

export async function ServicesHero() {
  const [sec, site] = await Promise.all([getSection("services", "services.hero"), getSettings()]);
  return (
    <section aria-labelledby="services-page-heading" className="bg-[#f5f6f0] pt-8 pb-10 sm:pt-10 lg:pb-12">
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
        <div className="mt-6 grid items-center gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <h1
              id="services-page-heading"
              className="font-display text-[clamp(2.2rem,1.3rem+3vw,4rem)] leading-[1.05] font-[760] tracking-[-0.02em] text-balance text-[#141414] max-sm:text-[2rem] max-sm:leading-[1.12]"
            >
              {sec.heading} <span className="text-[#0a6a22]">{sec.highlight}</span>
            </h1>
            <p className="mt-5 max-w-[36rem] text-[clamp(1.02rem,0.95rem+0.3vw,1.14rem)] leading-[1.7] text-[#2b2b2b]">{sec.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <EnquiryLink className={primaryBtn}>
                Request a Pickup <Arrow />
              </EnquiryLink>
              <a href={site.phoneHref} className={`${outlineBtn} max-sm:hidden`}>
                <PhoneIcon className="size-4" /> {site.phoneDisplay}
              </a>
            </div>
          </div>
          <HubScene label="SKV at the centre of four jobs: old electronics, server racks, hard drives and office clearance" className="mx-auto w-full max-w-[38rem]" />
        </div>
      </div>
    </section>
  );
}

const ctaCls =
  "group/cta inline-flex h-11 items-center gap-2 rounded-lg bg-[#0a5c1f] px-5 font-display text-[0.8rem] font-bold tracking-[0.03em] text-white uppercase shadow-[0_10px_22px_-14px_rgba(1,52,28,0.9)] transition-colors hover:bg-[#01341c]";

export async function ServicesGrid() {
  const sec = await getSection("services", "services.grid");
  return (
    <section aria-label="Our four main services" className="bg-[#eef6e8] pb-16 sm:pb-20 lg:pb-24">
      <ul className={`${container} grid gap-5 lg:grid-cols-2 lg:gap-6`}>
        {mainServices.map((m, i) => {
          // Photo from code; the words from the CMS. An item's text: the description, a blank line, then one point per line.
          const item = sec.items[i];
          const [body = "", ...rest] = paragraphs(item?.body ?? "");
          const d = { ...details[m.name], audience: item?.label ?? "", body, points: rest.flatMap((r) => r.split("\n")).map((x) => x.trim()).filter(Boolean) };
          const name = item?.title || m.name;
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
                    // From 640px the photo is cropped to fill a tall, narrow box, so its full height is needed:
                    // ask for a wide copy so the original size is served instead of a smaller, stretched one.
                    sizes="(min-width: 640px) 1200px, 100vw"
                    className={`object-cover ${d.focus} transition-transform duration-700 group-hover:scale-[1.04]`}
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 font-display text-[0.72rem] font-bold text-[#141414] tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="font-display text-[0.7rem] font-bold tracking-[0.08em] text-[#2f8a1b] uppercase">{d.audience}</p>
                  <h2 className="mt-2 font-display text-[1.45rem] leading-tight font-extrabold tracking-[-0.015em] text-[#141414]">
                    {name}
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
                        {sec.button}
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-0.5">
                          →
                        </span>
                        <span className="sr-only">: {m.name}</span>
                      </Link>
                    ) : (
                      <EnquiryLink href="#enquiry" service={m.name} ariaLabel={`Enquire about ${m.name}`} className={ctaCls}>
                        {sec.secondary}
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

/**
 * Links to the item pages under each main service, so every one of them is reachable
 * from a main page. The item pages themselves link nowhere (linkOtherPages is off).
 */
const itemGroups = [
  {
    title: "Household & business e-waste",
    note: "Single items or full loads, collected from homes, shops and offices.",
    links: [
      ["Computer Scrap Buyers", "/chennai/computer-scrap-buyers"],
      ["Laptop Scrap Buyers", "/chennai/laptop-scrap-buyers"],
      ["Mobile & Tablet Scrap", "/chennai/mobile-scrap-buyers"],
      ["Old TV Recycling", "/chennai/tv-recycling"],
      ["Battery Recycling", "/chennai/battery-recycling"],
      ["AC Recycling", "/chennai/ac-recycling"],
      ["Refrigerator Recycling", "/chennai/refrigerator-recycling"],
      ["Washing Machines & Appliances", "/chennai/home-appliance-scrap-buyers"],
      ["Printer Recycling", "/chennai/printer-scrap-buyers"],
      ["Electrical Waste & Cables", "/chennai/electrical-waste-recycling"],
      ["PCB & Components", "/chennai/pcb-scrap-buyers"],
      ["Solar Panel Recycling", "/chennai/solar-panel-recycling"],
    ],
  },
  {
    title: "Company IT, data & office clearance",
    note: "For businesses retiring equipment and the data on it, with records to match.",
    links: [
      ["IT Asset Disposition (ITAD)", "/chennai/it-asset-disposition"],
      ["Server & Networking Equipment", "/chennai/server-networking-recycling"],
      ["UPS & Inverter Batteries", "/chennai/ups-battery-disposal"],
      ["Recycling Certificates", "/chennai/e-waste-recycling-certificate"],
      ["Blancco Data Erasure", "/chennai/blancco-data-erasure"],
      ["Hard Disk Shredding", "/chennai/hard-disk-shredding"],
      ["SSD & Storage Media", "/chennai/ssd-media-destruction"],
      ["Workstation Dismantling", "/chennai/workstation-dismantling"],
      ["Server Room Removal", "/chennai/it-infrastructure-removal"],
      ["Office Relocation Clearance", "/chennai/office-relocation-clearance"],
    ],
  },
] as const;

export function ServicesByItem() {
  return (
    <section aria-labelledby="services-items-heading" className={`bg-white ${sectionY}`}>
      <div className={container}>
        <div className="mx-auto max-w-[46rem] text-center">
          <Eyebrow className="justify-center">By item</Eyebrow>
          <Heading id="services-items-heading">Scrap and recycling services in Chennai, item by item</Heading>
          <Lede className="mx-auto">Every item below has a page of its own: what we accept, how the pickup runs and the questions people ask most.</Lede>
        </div>
        <div className="mt-9 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {itemGroups.map((g) => (
            <div key={g.title} className="rounded-[1.1rem] border border-[#e6e4dc] bg-[#faf8f3] p-5 sm:p-7">
              <h3 className="font-display text-[1.2rem] leading-tight font-extrabold text-[#141414]">{g.title}</h3>
              <p className="mt-1.5 text-[0.9rem] leading-[1.55] text-[#5e5e5e]">{g.note}</p>
              <ul className="mt-5 grid grid-cols-2 gap-2 sm:gap-2.5">
                {g.links.map(([name, path]) => (
                  <li key={path}>
                    <Link
                      href={path}
                      className="group flex h-full items-center justify-between gap-3 rounded-lg border border-[#e6e3da] bg-white px-3 py-2.5 font-display text-[0.8rem] leading-snug font-semibold sm:px-4 sm:py-3 sm:text-[0.9rem] text-[#141414] transition-colors hover:border-[#3d9f25] hover:text-[#1f6b2a]"
                    >
                      {name}
                      <span aria-hidden="true" className="text-[#3d9f25] transition-transform duration-300 group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Not sure which one?" help beside the lead form. */
export async function ServicesHelp() {
  const [site, sec] = await Promise.all([getSettings(), getSection("services", "services.help")]);
  return (
    <section aria-labelledby="services-help-heading" className={`relative isolate overflow-hidden bg-[#01341c] text-white ${sectionY}`}>
      <RackBackdrop />
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <h2
            id="services-help-heading"
            className="font-display text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance"
          >
            {sec.heading}
          </h2>
          <p className="mt-4 max-w-[32rem] text-[1.02rem] leading-[1.65] text-white/80">
            {sec.intro}
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-display text-[0.98rem] font-bold max-md:justify-center">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-[#b9e3a7]">
              <PhoneIcon className="size-4" /> {site.phoneDisplay}
            </a>
            <a
              href={whatsappLink(site, "Hello SKV, I'm not sure which service I need.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-[#b9e3a7]"
            >
              <WhatsAppBrandLogo className="size-4" /> WhatsApp
            </a>
          </p>
        </div>
        <div id="enquiry" className="scroll-mt-28 rounded-[1.1rem] bg-[#faf8f3] p-6 text-[#141414] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-8">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
