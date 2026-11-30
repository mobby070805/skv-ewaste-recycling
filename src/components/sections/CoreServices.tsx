import Image, { type StaticImageData } from "next/image";
import corporateSorting from "@/assets/images/card-corporate-sorting.webp";
import degaussingDrive from "@/assets/images/card-degaussing-drive.webp";
import ewasteSorting from "@/assets/images/card-ewaste-sorting.webp";
import officeClearance from "@/assets/images/card-office-clearance.webp";
import Link from "next/link";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { isLive } from "@/lib/pages";
import { mainServices } from "@/lib/site";

type Visual = { body: string; image: StaticImageData; alt: string; focus: string };

/** Card copy and photo for each main service, in mainServices order (P1–P4). */
const visuals: Record<(typeof mainServices)[number]["name"], Visual> = {
  "E-Waste Recycling": {
    body: "Doorstep pickup and certified recycling for old electronics from homes, shops and offices.",
    image: ewasteSorting,
    alt: "Recycling workers in hard hats sorting circuit boards from scrap electronics",
    focus: "object-[50%_45%]",
  },
  "Corporate E-Waste Recycling": {
    body: "Bulk IT disposal for businesses, with data destruction and records for your audits.",
    image: corporateSorting,
    alt: "Workers in high-visibility vests sorting crates of old laptops and electronics",
    focus: "object-[50%_40%]",
  },
  "Hard Disk Degaussing": {
    body: "A strong magnetic field leaves hard drive data unrecoverable, with documented proof.",
    image: degaussingDrive,
    alt: "Technician's hands working on an opened hard disk drive",
    focus: "object-[50%_60%]",
  },
  "Office Demolition": {
    body: "Workstations, partitions, cabling and IT cleared from offices, with responsible disposal.",
    image: officeClearance,
    alt: "Cluttered old office with desks, chairs, printers and computers waiting to be cleared",
    focus: "object-[50%_60%]",
  },
};

const cards = mainServices.map((m) => ({ ...m, ...visuals[m.name] }));

const linkCls =
  "mt-auto inline-flex items-center gap-2.5 pt-5 text-[clamp(0.8rem,0.55rem+0.4vw,0.95rem)] font-bold text-[#0a5c1f] hover:text-[#03331e]";

export function CoreServices() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#faf8f3] font-display"
    >
      <div className="mx-auto w-full max-w-[95rem] px-5 sm:px-8 md:px-10 lg:w-[92%] lg:px-0 2xl:w-[90%] pt-14 pb-16 lg:pt-16 lg:pb-20 xl:pt-20 xl:pb-24">
        <p className="flex items-center gap-4 text-[0.75rem] font-bold tracking-[0.08em] text-[#141414] uppercase lg:text-[0.68rem]">
          Our core services
        </p>
        <h2
          id="services-heading"
          className="mt-5 text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#141414]"
        >
          Complete <span className="whitespace-nowrap">E-Waste</span>
          <br /> Solutions for Modern Businesses.
        </h2>

        <ul className="swipe-row relative mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[1.9rem] lg:grid-cols-4 lg:gap-[1.05rem]">
          {cards.map((c) => (
            <li
              key={c.name}
              id={`service-${c.anchor}`}
              className="group flex scroll-mt-32 flex-col overflow-hidden rounded-[0.6rem] border border-[#e3e1da] bg-[#fdfcf9] shadow-[0_2px_10px_-6px_rgba(1,52,28,0.12)] transition-shadow duration-300 hover:shadow-[0_18px_36px_-20px_rgba(1,52,28,0.35)]"
            >
              <div className="relative aspect-[224/128] overflow-hidden">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                  className={`object-cover ${c.focus} transition-transform duration-700 group-hover:scale-[1.04]`}
                />
              </div>
              <div className="flex flex-1 flex-col px-[1.15rem] pt-[1.05rem] pb-[1.15rem]">
                <h3 className="text-[clamp(1rem,0.55rem+0.75vw,1.3rem)] font-extrabold tracking-[-0.015em] text-[#141414]">
                  {c.name}
                </h3>
                <p className="mt-2 text-[clamp(0.8rem,0.55rem+0.4vw,0.95rem)] leading-[1.58] font-medium tracking-[-0.005em] text-[#141414]">
                  {c.body}
                </p>
                {/* Opens the service's own page once it is live; until then, the enquiry form. */}
                {isLive(c.path) ? (
                  <Link href={c.path} aria-label={`Explore service — ${c.name}`} className={linkCls}>
                    <ArrowDot />
                    Explore Service
                  </Link>
                ) : (
                  <EnquiryLink service={c.service} ariaLabel={`Enquire — ${c.name}`} className={linkCls}>
                    <ArrowDot />
                    Explore Service
                  </EnquiryLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ArrowDot() {
  return (
    <span className="grid size-[1.45rem] place-items-center rounded-full bg-[#0a5c1f] text-white transition-transform group-hover:translate-x-0.5">
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
