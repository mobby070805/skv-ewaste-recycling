import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import iso9001 from "@/assets/images/cert-iso9001.webp";
import iso14001 from "@/assets/images/cert-iso14001.webp";
import r2 from "@/assets/images/cert-r2.webp";
import tnpcb from "@/assets/images/cert-tnpcb.webp";
import boards from "@/assets/images/banner-recycling.webp";
import server from "@/assets/images/itam-server-tech.webp";
import drive from "@/assets/images/data-hdd-dark.webp";
import office from "@/assets/images/service-office.webp";
import crateSorting from "@/assets/images/card-corporate-sorting.webp";
import driveRepair from "@/assets/images/card-degaussing-drive.webp";
import sortingLine from "@/assets/images/card-ewaste-sorting.webp";
import officeClutter from "@/assets/images/card-office-clearance.webp";
import oldComputers from "@/assets/images/handle-computers.webp";
import laptopStack from "@/assets/images/handle-laptops.webp";
import tvPile from "@/assets/images/hero-ewaste-scrap.webp";
import batteries from "@/assets/images/handle-batteries.webp";
import oldAc from "@/assets/images/art-old-ac.webp";
import oldFridge from "@/assets/images/art-old-fridge.webp";
import oldPhones from "@/assets/images/art-old-phones.webp";
import oldAppliances from "@/assets/images/art-old-appliances.webp";
import printers from "@/assets/images/handle-printers.webp";
import electricalWaste from "@/assets/images/gallery-sorting.webp";
import pcbPile from "@/assets/images/alt-boards-pile.webp";
import solarPanels from "@/assets/images/art-solar-panels.webp";
import itadLaptop from "@/assets/images/svc-buyback.webp";
import serverRack from "@/assets/images/handle-servers.webp";
import upsBatteries from "@/assets/images/art-ups-batteries.webp";
import certificate from "@/assets/images/art-certificate.webp";
import blancco from "@/assets/images/svc-blancco.webp";
import shredding from "@/assets/images/data-hdd-open.webp";
import storageMedia from "@/assets/images/gallery-dismantling.webp";
import cubicles from "@/assets/images/itam-workstations.webp";
import serverRoom from "@/assets/images/gallery-it.webp";
import officeMove from "@/assets/images/service-office.webp";
import bankBranch from "@/assets/images/bank-building.webp";
import corporateIt from "@/assets/images/ind-corporate.webp";
import telecomSite from "@/assets/images/handle-infrastructure.webp";
import factoryFloor from "@/assets/images/ind-manufacturing.webp";
import governmentOffice from "@/assets/images/ind-government.webp";
import {
  AcIcon,
  BankIcon,
  BatteryIcon,
  BuildingIcon,
  CheckCircleIcon,
  ChipIcon,
  ClipboardCheckIcon,
  DesktopIcon,
  DocumentIcon,
  DriveEraseIcon,
  FactoryIcon,
  FridgeIcon,
  GovernmentIcon,
  LaptopIcon,
  LockIcon,
  MagnetIcon,
  MobileIcon,
  PinIcon,
  PlugIcon,
  PrinterIcon,
  RackIcon,
  RecycleIcon,
  SearchCheckIcon,
  ServerIcon,
  ShieldIcon,
  SolarIcon,
  TagIcon,
  TowerIcon,
  TruckIcon,
  TvIcon,
  UsersIcon,
  WarehouseIcon,
  WasherIcon,
} from "@/components/ui/Icons";
import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import { Reveal } from "@/components/ui/Reveal";
import truck from "@/assets/images/process-step-1.webp";
import bench from "@/assets/images/process-step-2.webp";
import { KeepHyphenated } from "@/components/ui/KeepHyphenated";
import { MoreFaqs } from "@/components/sections/MoreFaqs";
import { Eyebrow, container, outlineBtn, primaryBtn } from "@/components/ui/Section";
import { areas, chennaiBranches } from "@/lib/chennai";
import { certificationsPath } from "@/lib/certification-pages";
import { getSettings, whatsappLink } from "@/lib/settings";
import { cmsImagesUnoptimized, mediaUrl } from "@/lib/cms";
import type { HeroPhoto, IconKey, PillarContent } from "@/lib/pillar";
import { JumpLink } from "@/components/ui/JumpLink";

/**
 * Sections of a Chennai pillar page. Each takes the page's content
 * (lib/pillar.ts), so every pillar page shares one layout: the client's
 * "Pillar 1" design, set in the homepage's type and colours.
 */

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
type Props = { content: PillarContent };
/**
 * Paths that may be linked to (lib/service-pages.ts getLivePaths), for links that wait for their
 * page. Empty on a page set to link to no other pages (CMS: linkOtherPages off).
 */
type LiveProps = Props & { live: ReadonlySet<string> };

const icons: Record<IconKey, Icon> = {
  computer: DesktopIcon,
  laptop: LaptopIcon,
  tv: TvIcon,
  mobile: MobileIcon,
  battery: BatteryIcon,
  ac: AcIcon,
  fridge: FridgeIcon,
  washer: WasherIcon,
  printer: PrinterIcon,
  electrical: PlugIcon,
  pcb: ChipIcon,
  solar: SolarIcon,
  server: ServerIcon,
  rack: RackIcon,
  recycle: RecycleIcon,
  magnet: MagnetIcon,
  erase: DriveEraseIcon,
  shield: ShieldIcon,
  office: BuildingIcon,
  certified: ShieldIcon,
  inspection: SearchCheckIcon,
  pickup: TruckIcon,
  lock: LockIcon,
  pricing: TagIcon,
  warehouses: WarehouseIcon,
  contact: UsersIcon,
  records: DocumentIcon,
  banks: BankIcon,
  corporates: BuildingIcon,
  telecom: TowerIcon,
  government: GovernmentIcon,
  datacentres: ServerIcon,
  manufacturing: FactoryIcon,
};

/* ---------- Shared look: layout from the client's design, type from the homepage ---------- */

/** Like the homepage, the hero is set in Montserrat and every other section in the display face. */
const hero = "font-[family-name:var(--font-hero)]";
const display = "font-display";
const sectionY = "py-14 sm:py-16";
/** Same as the homepage section heading (components/ui/Section.tsx Heading). */
const h2 = `${display} text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance text-[#141414]`;
/** Same as the homepage section intro (Lede). */
const intro = "mt-5 max-w-[38rem] text-[clamp(1rem,0.93rem+0.3vw,1.14rem)] leading-[1.68] text-[#474747]";
const card = "relative rounded-[1.1rem] border border-[#e6e4dc] bg-white transition-colors duration-300 hover:border-[#3d9f25]/50";
/** The homepage buttons. */
const solidBtn = `group ${primaryBtn}`;
const lineBtn = `group ${outlineBtn} bg-white`;
/**
 * The hero's main button, set in the hero font like the homepage hero (its capital Q has no long
 * tail). Phones: it shares a row with the WhatsApp button, so it takes the remaining width and its
 * label may wrap to two lines on narrow screens.
 */
const heroBtn = `${hero} group inline-flex h-12 items-center justify-center gap-3 rounded-lg bg-cta px-7 text-[0.8rem] font-bold tracking-[0.03em] whitespace-nowrap text-cta-ink uppercase shadow-[0_12px_24px_-14px_rgba(160,105,0,0.85)] transition-colors hover:bg-cta-hover xl:h-[3.25rem] xl:text-[0.84rem] max-sm:h-auto max-sm:min-h-12 max-sm:min-w-0 max-sm:flex-1 max-sm:gap-2 max-sm:px-3.5 max-sm:py-2.5 max-sm:tracking-[0.02em] max-sm:text-center max-sm:leading-tight max-sm:whitespace-normal`;
const Arrow = () => (
  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
    →
  </span>
);

function Tile({ Icon, className = "" }: { Icon: Icon; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-11 shrink-0 place-items-center rounded-[0.75rem] bg-[#eaf4e2] text-[#0a6a22] ${className}`}
    >
      <Icon className="size-[1.35rem]" strokeWidth={1.7} />
    </span>
  );
}

function Centred({ id, title, children }: { id: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-[44rem] text-center">
      <h2 id={id} className={h2}>
        {typeof title === "string" ? <KeepHyphenated text={title} /> : title}
      </h2>
      {children && <p className={`${intro} mx-auto`}>{children}</p>}
    </div>
  );
}

const marks = [
  { src: iso14001, alt: "ISO 14001 Environmental Management System" },
  { src: tnpcb, alt: "Tamil Nadu Pollution Control Board (TNPCB)" },
  { src: r2, alt: "R2v3 Certified Responsible Recycling" },
  { src: iso9001, alt: "ISO 9001:2015 Quality Management certified company" },
];

/* ---------- 1. Hero ---------- */

export const heroPhotos: Record<HeroPhoto, StaticImageData> = {
  boards,
  server,
  drive,
  office,
  "sorting-line": sortingLine,
  "crate-sorting": crateSorting,
  "drive-repair": driveRepair,
  "office-clutter": officeClutter,
  "old-computers": oldComputers,
  "laptop-stack": laptopStack,
  "tv-pile": tvPile,
  batteries,
  "old-phones": oldPhones,
  "old-ac": oldAc,
  "old-fridge": oldFridge,
  "old-appliances": oldAppliances,
  printers,
  "electrical-waste": electricalWaste,
  "pcb-pile": pcbPile,
  "solar-panels": solarPanels,
  "itad-laptop": itadLaptop,
  "server-rack": serverRack,
  "ups-batteries": upsBatteries,
  certificate,
  blancco,
  shredding,
  "storage-media": storageMedia,
  cubicles,
  "server-room": serverRoom,
  "office-move": officeMove,
  "bank-branch": bankBranch,
  "corporate-it": corporateIt,
  "telecom-site": telecomSite,
  "government-office": governmentOffice,
  "factory-floor": factoryFloor,
};
const truckAlt = "An SKV E-Waste Recycling truck beside wrapped pallets of old computers";

/** Descriptions of the photos that stand in for a drawing described in the CMS. */
const photoAlts: Partial<Record<HeroPhoto, string>> = {
  "electrical-waste": "A heap of old cables, wires and small electronics",
  "itad-laptop": "A technician opening a laptop on a workbench",
  blancco: "A laptop running a script in front of a larger monitor",
  shredding: "An opened hard disk showing its platter and head",
  "storage-media": "A hard drive taken apart into its case, cover and circuit board",
  cubicles: "Rows of desks and monitors on an open office floor",
  "server-room": "An aisle between rows of server racks",
  "office-move": "A glass-walled office cleared down to a table and chairs",
  "bank-branch": "An office building seen from street level",
  "corporate-it": "An open-plan corporate office with desks and workstations",
  "telecom-site": "A wiring cabinet with rows of connected network cables",
  "government-office": "A sandstone government building beside water",
  "factory-floor": "A production line inside a factory",
};
export const heroAlt = (v: PillarContent["visual"]) => (v.image ? v.alt : (photoAlts[v.photo] ?? v.alt));

/** Where each hero photo is anchored when cropped to the frame (the drive photo is portrait). */
const heroFocus: Record<HeroPhoto, string> = {
  boards: "object-center",
  server: "object-center",
  drive: "object-[50%_58%]",
  office: "object-[50%_60%]",
  "sorting-line": "object-[40%_50%]",
  "crate-sorting": "object-[50%_45%]",
  "drive-repair": "object-[50%_55%]",
  "office-clutter": "object-[50%_55%]",
  "old-computers": "object-[30%_50%]",
  "laptop-stack": "object-center",
  "tv-pile": "object-[45%_60%]",
  batteries: "object-[50%_40%]",
  "old-phones": "object-center",
  "old-ac": "object-center",
  "old-fridge": "object-center",
  "old-appliances": "object-center",
  printers: "object-[22%_50%]",
  "electrical-waste": "object-center",
  "pcb-pile": "object-center",
  "solar-panels": "object-center",
  "itad-laptop": "object-center",
  "server-rack": "object-center",
  "ups-batteries": "object-center",
  certificate: "object-center",
  blancco: "object-center",
  shredding: "object-center",
  "storage-media": "object-center",
  cubicles: "object-center",
  "server-room": "object-center",
  "office-move": "object-center",
  "bank-branch": "object-center",
  "corporate-it": "object-center",
  "telecom-site": "object-center",
  "government-office": "object-center",
  "factory-floor": "object-center",
};

function HeroCard({ card, className = "" }: { card: PillarContent["visual"]["badge"]; className?: string }) {
  const I = icons[card.icon];
  return (
    <div
      className={`absolute flex items-center gap-3 rounded-[1rem] bg-white py-2.5 pr-4 pl-2.5 ${className}`}
    >
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-[0.7rem] bg-[#eaf4e2] text-[#0a6a22] sm:size-10">
        <I className="size-5" strokeWidth={1.8} />
      </span>
      <span>
        <span className={`${hero} block text-[0.86rem] leading-tight font-bold whitespace-nowrap text-[#141414]`}>{card.title}</span>
        <span className="mt-0.5 block text-[0.76rem] whitespace-nowrap text-[#5e5e5e]">{card.sub}</span>
      </span>
    </div>
  );
}

/** The picture at the top of a page, also shown on cards that link to it. */
export function heroPicture(visual: PillarContent["visual"], path: string) {
  if (visual.image)
    return { src: mediaUrl(visual.image.url), unoptimized: cmsImagesUnoptimized, focus: "object-center", onRoad: false };
  // Area pages whose CMS picture is a drawing of appliances show the pickup truck instead.
  const onRoad = path.includes("-recycling-in-") && visual.photo === "old-appliances";
  return { src: onRoad ? truck : heroPhotos[visual.photo], unoptimized: false, focus: heroFocus[visual.photo], onRoad };
}

/** Hero picture: one photo in a plain rounded frame with a single white card on its corner. */
function HeroVisual({ visual, path }: { visual: PillarContent["visual"]; path: string }) {
  const { src, unoptimized, focus, onRoad } = heroPicture(visual, path);
  return (
    <figure className="rise relative w-full">
      <div className="relative aspect-[5/4] overflow-hidden rounded-[1.25rem] bg-[#f1f4ee] max-sm:aspect-[3/2]">
        {/* An image uploaded in the CMS replaces the built-in photo. */}
        <Image
          src={src}
          alt={onRoad ? truckAlt : heroAlt(visual)}
          fill
          // No blur preview: it loads first (priority), and not every hero photo has one generated.
          priority
          unoptimized={unoptimized}
          sizes="(min-width: 1024px) 46vw, 100vw"
          className={`object-cover ${focus}`}
        />
      </div>
      <HeroCard card={visual.badge} className="bottom-4 left-4" />
    </figure>
  );
}

/**
 * Breadcrumb trail above a pillar page's own name; same steps as its BreadcrumbList
 * data (PillarPage.tsx). Industry pages sit under the Industries hub, the rest under Services.
 */
export const breadcrumbTrail = (path: string) => {
  const home = { label: "Home", href: "/" };
  if (path === "/certifications") return [home];
  if (path.startsWith("/industries/")) return [home, { label: "Industries", href: "/industries" }];
  return [home, { label: "Services", href: "/services" }];
};

function Crumb() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3 shrink-0 text-[#a3a3a3]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 3.5 4.5 4.5L6 12.5" />
    </svg>
  );
}

function Breadcrumbs({ current, path }: { current: string; path: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.82rem]">
      {/* One line always: on phones the current page's name shortens with "…" instead of wrapping. */}
      <ol className="flex items-center gap-2 whitespace-nowrap">
        {breadcrumbTrail(path).map((b, i) => (
          <li key={b.href} className="flex shrink-0 items-center gap-2">
            {i > 0 && <Crumb />}
            <Link href={b.href} className="inline-flex items-center gap-1.5 font-medium text-[#5e5e5e] transition-colors hover:text-[#2f8a1b]">
              {i === 0 && (
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 7.2 8 2.5l5.5 4.7V13a.8.8 0 0 1-.8.8H10V10H6v3.8H3.3a.8.8 0 0 1-.8-.8V7.2Z" />
                </svg>
              )}
              {b.label}
            </Link>
          </li>
        ))}
        <li className="flex min-w-0 items-center gap-2">
          <Crumb />
          <span aria-current="page" className="truncate font-semibold text-[#141414]">
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}

export async function ChennaiHero({ content: c, flip = false }: Props & { flip?: boolean }) {
  const settings = await getSettings();
  // The place at the end of the heading ("Near You in Chennai", "in Adyar, Chennai") is set in green, like the homepage's.
  const place = /\s((?:near (?:you|me) )?in [A-Z][\w]+(?:, Chennai)?)$/i.exec(c.h1)?.[1] ?? "";
  return (
    <section
      aria-labelledby="pillar-heading"
      className="bg-[#faf8f3]"
    >
      <div className={`${container} pt-5 pb-10 lg:pb-12`}>
        <Breadcrumbs current={c.breadcrumb} path={c.path} />

        <div className="mt-5 grid items-center gap-8 lg:mt-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 xl:gap-16">
          <div className={`rise min-w-0 ${flip ? "lg:order-2" : ""}`}>
            <h1
              id="pillar-heading"
              className={`${hero} text-[clamp(2rem,1.3rem+2.9vw,3.5rem)] leading-[1.07] font-bold tracking-[-0.03em] text-balance text-[#141414] max-md:text-center max-sm:text-[1.8rem] max-sm:leading-[1.12] lg:text-[clamp(2.1rem,min(3.5vw,6.4svh),3.7rem)]`}
            >
              <KeepHyphenated text={place ? c.h1.slice(0, -place.length) : c.h1} />
              {place && <span className="text-[#0a6a22]">{place}</span>}
            </h1>
            <ul className="mt-5 grid gap-x-6 gap-y-2.5 max-sm:mt-4 max-sm:gap-y-1.5 xl:grid-cols-2">
              {c.heroPoints.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[0.98rem] leading-snug text-[#2b2b2b] sm:text-[1.04rem]">
                  <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-[#3d9f25]" strokeWidth={1.8} />
                  {p}
                </li>
              ))}
            </ul>
            {/* Main button and, beside it, a smaller WhatsApp button (white, green outline), on one row. */}
            <div className="mt-6 flex items-stretch gap-2.5 sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3">
              <JumpLink href="#quote" className={heroBtn}>
                {c.primaryCta} <Arrow />
              </JumpLink>
              <a
                href={whatsappLink(settings, c.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${hero} group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border-[1.5px] border-[#3d9f25] bg-white px-3.5 text-[0.84rem] font-semibold whitespace-nowrap text-[#0a5c1f] transition-colors hover:bg-[#f1f7ec] max-sm:min-h-12 max-sm:gap-1.5 max-sm:px-2.5 max-sm:text-[0.8rem] sm:h-10`}
              >
                <WhatsAppBrandLogo className="size-4" />
                <span className="sm:hidden">WhatsApp</span>
                <span className="max-sm:hidden">Chat on WhatsApp</span>
              </a>
            </div>
            {/* Trust notes, a tick before each. Phones: one row of three columns; larger screens: one line. */}
            <ul className="mt-5 grid grid-cols-[repeat(3,auto)] justify-between gap-x-3 text-[0.78rem] leading-snug font-medium text-[#2b2b2b] sm:flex sm:flex-wrap sm:justify-start sm:gap-x-5 sm:gap-y-2 sm:text-[0.9rem] lg:[@media(max-height:700px)]:hidden">
              {c.trustNotes.map((n) => (
                <li key={n} className="flex min-w-0 items-start gap-1 sm:items-center sm:gap-1.5">
                  <CheckCircleIcon aria-hidden="true" className="mt-px size-3.5 shrink-0 text-[#3d9f25] sm:mt-0 sm:size-[1.05rem]" strokeWidth={2} />
                  {/* Non-breaking hyphen keeps "e-waste" on one line. */}
                  {n.replace(/\b(e)-(waste)\b/gi, "$1\u2011$2")}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex max-w-[34rem] flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#01341c]/12 pt-4 max-sm:mt-3.5 max-sm:block max-sm:pt-3">
              <p className={`${display} text-[0.68rem] leading-tight font-bold tracking-[0.1em] text-[#5e5e5e] uppercase max-sm:sr-only`}>
                Certified &amp;
                <br className="max-sm:hidden" /> authorised
              </p>
              <ul
                aria-label="Certifications"
                className="flex flex-wrap items-center gap-5 sm:gap-6 max-sm:grid max-sm:grid-cols-4 max-sm:gap-0"
              >
                {marks.map((m, i) => (
                  <li
                    key={m.alt}
                    className={`max-sm:flex max-sm:h-14 max-sm:items-center max-sm:justify-center ${
                      i > 0 ? "max-sm:border-l max-sm:border-[#ebe8e0]" : ""
                    }`}
                  >
                    <Image src={m.src} alt={m.alt} sizes="80px" className="h-11 w-auto object-contain max-sm:h-12 max-sm:max-w-[3.6rem] sm:h-12" />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <HeroVisual visual={c.visual} path={c.path} />
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Figures ---------- */

const figureIcons: Icon[] = [ClipboardCheckIcon, UsersIcon, WarehouseIcon, PinIcon];

export async function ChennaiFigures() {
  const { stats, offices } = await getSettings();
  // The design's fourth figure counts Chennai branches only.
  const items = [...stats.slice(0, 3), { value: chennaiBranches(offices).length, suffix: "", label: "Chennai branches" }];
  return (
    <section aria-label="SKV in numbers" className="bg-[#dcefcf] text-[#01341c]">
      <dl className={`${container} grid grid-cols-4 py-5 max-md:px-2`}>
        {items.map((s, i) => {
          const I = figureIcons[i];
          return (
            <div
              key={s.label}
              className={`flex items-center justify-center gap-3 px-2 max-md:flex-col max-md:justify-start max-md:gap-1.5 max-md:px-1 max-md:text-center lg:gap-4 ${i > 0 ? "border-l border-[#01341c]/15" : ""}`}
            >
              <I className="size-7 shrink-0 text-[#0a6a22] lg:size-9" strokeWidth={1.4} />
              <div className="flex flex-col-reverse">
                <dt className="mt-1.5 text-[0.7rem] leading-snug text-[#2f4a39] md:text-[0.9rem]">{s.label}</dt>
                <dd className={`${hero} text-[1.2rem] leading-none font-bold tracking-[-0.02em] md:text-[1.7rem]`}>
                  {s.value}
                  <span className="text-[#0a6a22]">{s.suffix}</span>
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

/* ---------- 3. Why choose ---------- */

/**
 * Why choose SKV: heading, intro, quote button and the pickup-team photo on
 * the left; the six reasons as cards on the right, each lifting and turning
 * its icon green on hover. On desktop the left column is exactly as tall as
 * the cards: the photo fills whatever space the text leaves and sits level
 * with the bottom of the last row.
 */
/** SKV at work: the bench on data pages, the pickup truck everywhere else. Fills its frame. */
function WorkPhoto({ path }: { path: string }) {
  const data = /degauss|shred|erasure|ssd|media|asset|server|infrastructure/.test(path);
  return (
    <Image
      src={data ? bench : truck}
      alt={data ? "Gloved hands dismantling a circuit board beside an open hard drive" : truckAlt}
      fill
      sizes="(min-width: 1024px) 38vw, 1px"
      className="object-cover"
    />
  );
}

/** Why, "tiles": heading, intro and photo on the left, two columns of tiles on the right. */
function WhyTiles({ content: c }: Props) {
  return (
    <section aria-labelledby="why-heading" className={`overflow-hidden bg-white ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 xl:gap-20`}>
        <div className="flex flex-col">
          <Eyebrow>Why choose SKV</Eyebrow>
          <h2 id="why-heading" className={`${h2} mt-5`}>
            <KeepHyphenated text={c.why.title} />
          </h2>
          <p className={intro}>{c.why.intro}</p>
          <div className="relative mt-7 hidden min-h-[13rem] flex-1 overflow-hidden rounded-[1.1rem] lg:block">
            <WorkPhoto path={c.path} />
          </div>
          {/* Desktop: under the photo, level with the bottom of the cards. */}
          <JumpLink href="#quote" className={`${solidBtn} mt-8 self-start max-lg:hidden`}>
            {c.primaryCta} <Arrow />
          </JumpLink>
        </div>

        {/* Two tiles per row on every screen; on phones they are compact, icon above the title.
            Desktop: the rows stretch so the last one ends level with the button on the left. */}
        <ul className="grid grid-cols-2 gap-3 max-lg:content-start sm:gap-4 xl:gap-5">
          {c.why.reasons.map((r, i) => {
            const I = icons[r.icon];
            return (
              <Reveal as="li" key={r.title} delay={(i % 2) * 80}>
                <div className="group flex h-full flex-col rounded-[1.1rem] border border-[#e6e4dc] bg-white p-5 transition-colors lg:justify-between duration-300 hover:border-[#3d9f25]/50 max-sm:p-4 xl:p-6">
                  <div className="flex shrink-0 items-start justify-between">
                    <span
                      aria-hidden="true"
                      className="grid size-10 place-items-center rounded-[0.75rem] bg-[#eaf4e2] text-[#0a6a22] sm:size-12"
                    >
                      <I className="size-5 sm:size-7" strokeWidth={1.6} />
                    </span>
                    <span aria-hidden="true" className={`${display} text-[0.78rem] font-bold tracking-[0.08em] text-[#b5b5b5] tabular-nums max-sm:hidden`}>
                      0{i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className={`${display} mt-3.5 text-[0.98rem] leading-snug font-bold text-[#141414] sm:mt-4 sm:text-[1.15rem]`}>
                      {r.title}
                    </h3>
                    <p className="mt-1.5 text-[0.84rem] leading-[1.5] text-[#474747] sm:mt-2 sm:text-[0.95rem] sm:leading-[1.6]">{r.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
        {/* Phones and tablets: the button closes the section, centred under the reasons. */}
        <JumpLink href="#quote" className={`${solidBtn} justify-self-center lg:hidden`}>
          {c.primaryCta} <Arrow />
        </JumpLink>
      </div>
    </section>
  );
}

/* ---------- 4. How it works ---------- */

/** One step: its number, the words and a link. */
function StepCard({ content: c, i, dark = false }: Props & { i: number; dark?: boolean }) {
  const step = c.steps.items[i];
  return (
    <div className={`flex h-full flex-col items-start rounded-[1.1rem] border p-6 xl:p-7 ${dark ? "border-white/15" : "border-[#e6e4dc] bg-white"}`}>
      <span aria-hidden="true" className={`${display} grid size-11 place-items-center rounded-full text-[1.05rem] font-bold ${dark ? "bg-white/10 text-[#a6dd86]" : "bg-[#eaf4e2] text-[#0a6a22]"}`}>{i + 1}</span>
      <h3 className={`${display} mt-5 text-[1.2rem] leading-tight font-bold tracking-[-0.01em] ${dark ? "" : "text-[#141414]"}`}>{step.title}</h3>
      <p className={`mt-2 mb-3 text-[0.96rem] leading-[1.6] ${dark ? "text-white/80" : "text-[#474747]"}`}>{step.body}</p>
      <JumpLink href={step.link.href} className={`${display} group mt-auto inline-flex min-h-11 items-center gap-2 text-[0.88rem] font-bold ${dark ? "text-[#a6dd86] hover:text-white" : "text-[#0a6a22] hover:text-[#141414]"}`}>
        {step.link.label} <Arrow />
      </JumpLink>
    </div>
  );
}

/** Steps, "cards": centred heading over three cards. */
function StepsCards({ content: c }: Props) {
  return (
    <section id="how-it-works" aria-labelledby="steps-heading" className={`overflow-hidden bg-[#f5f6f0] ${sectionY}`}>
      <div className={container}>
        <Eyebrow className="mb-4 justify-center">How it works</Eyebrow>
        <Centred id="steps-heading" title={c.steps.title}>
          {c.steps.intro}
        </Centred>
        <ol className="swipe-row mt-9 grid gap-5 md:grid-cols-3 xl:gap-6">
          {c.steps.items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90}>
              <StepCard content={c} i={i} />
            </Reveal>
          ))}
        </ol>
        <div className="mt-9 text-center">
          <JumpLink href="#quote" className={solidBtn}>
            {c.primaryCta} <Arrow />
          </JumpLink>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. What we do ---------- */

/**
 * Card widths for the item grid, so every row looks full: desktop takes 3 or 4 per row,
 * whichever leaves the fuller last row (6 cards = 3 + 3, 8 = 4 + 4), and any cards left
 * over, there or in the two-per-row phone layout, sit centred under the row above.
 */
const tileWidth = {
  2: "basis-[calc((100%-0.75rem)/2)] sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-1.25rem)/2)]",
  3: "basis-[calc((100%-0.75rem)/2)] sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]",
  4: "basis-[calc((100%-0.75rem)/2)] sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-3.75rem)/4)]",
} as const;
const tileColumns = (n: number): 2 | 3 | 4 => {
  if (n <= 2) return 2;
  const fill = (cols: number) => (n % cols === 0 ? 1 : (n % cols) / cols);
  return fill(3) > fill(4) ? 3 : 4;
};

/** Offer, "grid": icon cards that fill every row. Also draws the related-services cards. */
function OfferGrid({
  content: c,
  live: livePaths,
  block = c.offer,
  id = "what-we-do",
  tone = "bg-[#faf8f3]",
}: LiveProps & { block?: PillarContent["offer"]; id?: string; tone?: string }) {
  const width = tileWidth[tileColumns(block.items.length)];
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-24 ${tone} ${sectionY}`}>
      <div className={container}>
        <Centred id={`${id}-heading`} title={block.title}>
          {block.intro}
        </Centred>
        <ul className="mt-9 flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-5">
          {block.items.map((item, i) => {
            // VIEW DETAILS appears once the item's own page is live.
            const live = item.path ? livePaths.has(item.path) : false;
            return (
              <Reveal as="li" key={item.key} delay={(i % 4) * 60} className={`${card} ${width} flex min-w-0 shrink-0 grow-0 flex-col p-4 sm:p-5`}>
                <Tile Icon={icons[item.icon]} />
                <h3 className={`${display} mt-4 text-[0.95rem] leading-snug font-bold text-[#141414] sm:text-[1.02rem]`}>{item.title}</h3>
                <p className="mt-1.5 text-[0.85rem] leading-[1.5] text-[#5e5e5e] sm:text-[0.9rem]">{item.body}</p>
                {live && item.path && (
                  <Link
                    href={item.path}
                    className={`${display} group mt-auto inline-flex items-center gap-2 pt-4 text-[0.75rem] font-bold tracking-[0.05em] text-[#1f6b2a] uppercase hover:text-[#141414]`}
                  >
                    View details <Arrow />
                    <span className="sr-only">: {item.title}</span>
                  </Link>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Other designs for Why, Steps and Offer (picked per page in lib/page-designs.ts) ---------- */

/** Why, "band": a deep-green band, heading beside the intro, reasons in open columns. */
function WhyBand({ content: c }: Props) {
  const n = c.why.reasons.length;
  return (
    <section aria-labelledby="why-heading" className={`relative isolate overflow-hidden bg-[#01341c] text-white ${sectionY}`}>
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-32 -z-10 size-[32rem] rounded-full bg-[#3d9f25]/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-48 -z-10 size-[30rem] rounded-full bg-[#0f6b34]/45 blur-3xl" />
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14">
          <div>
            <p className={`${display} text-[0.75rem] font-bold tracking-[0.12em] text-[#a6dd86] uppercase max-md:text-center`}>Why choose SKV</p>
            <h2 id="why-heading" className={`${h2} mt-4 !text-white`}>
              <KeepHyphenated text={c.why.title} />
            </h2>
          </div>
          <div className="max-md:text-center">
            <p className="text-[clamp(1rem,0.93rem+0.3vw,1.1rem)] leading-[1.7] text-white/75">{c.why.intro}</p>
          </div>
        </div>
        <ul className={`mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5 ${n % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {c.why.reasons.map((r, i) => {
            const I = icons[r.icon];
            return (
              <Reveal as="li" key={r.title} delay={(i % 4) * 70} className="rounded-[1.1rem] bg-white/[0.07] p-4 ring-1 ring-white/12 sm:p-6">
                <div className="flex items-center justify-between">
                  <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-[#3d9f25] text-white shadow-[0_10px_24px_-10px_rgba(61,159,37,0.9)] sm:size-12">
                    <I className="size-5 sm:size-6" strokeWidth={1.7} />
                  </span>
                  <span aria-hidden="true" className={`${display} text-[0.78rem] font-bold tracking-[0.08em] text-white/35 tabular-nums`}>
                    0{i + 1}
                  </span>
                </div>
                <h3 className={`${display} mt-5 text-[1rem] leading-snug font-bold sm:text-[1.12rem]`}>{r.title}</h3>
                <p className="mt-2 text-[0.86rem] leading-[1.55] text-white/70 sm:text-[0.95rem] sm:leading-[1.6]">{r.body}</p>
              </Reveal>
            );
          })}
        </ul>
        <div className="mt-9 flex justify-center">
          <JumpLink href="#quote" className={solidBtn}>
            {c.primaryCta} <Arrow />
          </JumpLink>
        </div>
      </div>
    </section>
  );
}

/** Why, "list": heading and button on the left, reasons as a ruled list on the right. */
function WhyList({ content: c }: Props) {
  return (
    <section aria-labelledby="why-heading" className={`bg-white ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Why choose SKV</Eyebrow>
          <h2 id="why-heading" className={`${h2} mt-5`}>
            <KeepHyphenated text={c.why.title} />
          </h2>
          <p className={intro}>{c.why.intro}</p>
          <div className="relative mt-7 aspect-[16/9] overflow-hidden rounded-[1.1rem] max-lg:hidden">
            <WorkPhoto path={c.path} />
          </div>
          <JumpLink href="#quote" className={`${solidBtn} mt-7 max-lg:hidden`}>
            {c.primaryCta} <Arrow />
          </JumpLink>
        </div>
        <ol className="flex flex-col gap-3 lg:justify-between">
          {c.why.reasons.map((r, i) => {
            const I = icons[r.icon];
            return (
              <Reveal as="li" key={r.title} delay={(i % 4) * 60} className="group flex flex-1 items-center gap-4 rounded-[1.1rem] border border-[#e6e4dc] bg-white p-4 transition-colors duration-300 hover:border-[#3d9f25]/50 sm:gap-6 sm:p-6">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-[#eaf4e2] text-[#0a6a22] sm:size-14"
                >
                  <I className="size-5 sm:size-6" strokeWidth={1.7} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className={`${display} text-[1.02rem] leading-snug font-bold text-[#141414] sm:text-[1.2rem]`}>{r.title}</span>
                    <span aria-hidden="true" className={`${display} text-[0.78rem] font-bold text-[#b5b5b5] tabular-nums`}>
                      0{i + 1}
                    </span>
                  </span>
                  <span className="mt-1.5 block text-[0.9rem] leading-[1.6] text-[#474747] sm:text-[0.98rem]">{r.body}</span>
                </span>
              </Reveal>
            );
          })}
        </ol>
        <JumpLink href="#quote" className={`${solidBtn} justify-self-center lg:hidden`}>
          {c.primaryCta} <Arrow />
        </JumpLink>
      </div>
    </section>
  );
}

export function ChennaiWhy({ content: c }: Props) {
  if (c.design.why === "band") return <WhyBand content={c} />;
  if (c.design.why === "list") return <WhyList content={c} />;
  return <WhyTiles content={c} />;
}

/**
 * Steps, "line": heading beside the intro over three outlined steps. Dark green, or
 * light on a page that already has a dark band of its own.
 */
function StepsLine({ content: c }: Props) {
  const dark = c.design.why !== "band" && !c.path.includes("-in-") && !c.features.some((f) => f.layout === "factors");
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-heading"
      className={`relative overflow-hidden ${dark ? "bg-[#01341c] text-white" : "bg-[#f5f6f0]"} ${sectionY}`}
    >
      <div className={container}>
        <div className="grid gap-x-16 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow dark={dark}>How it works</Eyebrow>
            <h2 id="steps-heading" className={`${h2} mt-4 ${dark ? "!text-white" : ""}`}>
              <KeepHyphenated text={c.steps.title} />
            </h2>
          </div>
          <p className={`${intro} ${dark ? "!text-white/80" : ""} max-md:mx-auto max-md:text-center`}>{c.steps.intro}</p>
        </div>
        <ol className="swipe-row mt-9 grid gap-5 md:grid-cols-3 xl:gap-6">
          {c.steps.items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90}>
              <StepCard content={c} i={i} dark={dark} />
            </Reveal>
          ))}
        </ol>
        <div className="mt-9 text-center">
          <JumpLink href="#quote" className={solidBtn}>
            {c.primaryCta} <Arrow />
          </JumpLink>
        </div>
      </div>
    </section>
  );
}

/** Steps, "split": heading and button on the left, steps as ruled rows on the right. */
function StepsSplit({ content: c }: Props) {
  return (
    <section id="how-it-works" aria-labelledby="steps-heading" className={`bg-[#f5f6f0] ${sectionY}`}>
      <div className={`${container} grid gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16`}>
        <div className="max-md:text-center">
          <Eyebrow className="max-md:justify-center">How it works</Eyebrow>
          <h2 id="steps-heading" className={`${h2} mt-4`}>
            <KeepHyphenated text={c.steps.title} />
          </h2>
          <p className={`${intro} max-md:mx-auto`}>{c.steps.intro}</p>
          <JumpLink href="#quote" className={`${solidBtn} mt-7 max-lg:hidden`}>
            {c.primaryCta} <Arrow />
          </JumpLink>
        </div>
        <ol className="border-t border-[#dcdfd4]">
          {c.steps.items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="grid grid-cols-[auto_1fr] gap-x-5 border-b border-[#dcdfd4] py-6 sm:gap-x-8">
              <span aria-hidden="true" className={`${display} text-[1.6rem] leading-none font-bold text-[#3d9f25] tabular-nums sm:text-[2rem]`}>{String(i + 1).padStart(2, "0")}</span>
              <div className="flex flex-col items-start">
                <h3 className={`${display} text-[1.12rem] leading-tight font-bold text-[#141414] sm:text-[1.25rem]`}>{s.title}</h3>
                <p className="mt-2 text-[0.96rem] leading-[1.6] text-[#474747]">{s.body}</p>
                <JumpLink href={s.link.href} className={`${display} group mt-1 inline-flex min-h-11 items-center gap-2 text-[0.88rem] font-bold text-[#0a6a22] hover:text-[#141414]`}>
                  {s.link.label} <Arrow />
                </JumpLink>
              </div>
            </Reveal>
          ))}
        </ol>
        <JumpLink href="#quote" className={`${solidBtn} justify-self-center lg:hidden`}>
          {c.primaryCta} <Arrow />
        </JumpLink>
      </div>
    </section>
  );
}

export function ChennaiSteps({ content: c }: Props) {
  if (c.design.steps === "line") return <StepsLine content={c} />;
  if (c.design.steps === "split") return <StepsSplit content={c} />;
  return <StepsCards content={c} />;
}

/** An item's VIEW DETAILS link, covering its whole card, shown once the item's own page is live. */
function ItemLink({ item, live }: { item: { path: string | null; title: string }; live: ReadonlySet<string> }) {
  if (!item.path || !live.has(item.path)) return null;
  return (
    <Link
      href={item.path}
      className={`${display} group mt-3 inline-flex items-center gap-2 text-[0.75rem] font-bold tracking-[0.05em] text-[#1f6b2a] uppercase after:absolute after:inset-0 after:rounded-[1.1rem] hover:text-[#141414]`}
    >
      View details <Arrow />
      <span className="sr-only">: {item.title}</span>
    </Link>
  );
}

/** Offer, "list": heading beside the intro, items in a ruled two-column list without boxes. */
function OfferList({ content: c, live }: LiveProps) {
  return (
    <section id="what-we-do" aria-labelledby="offer-heading" className={`scroll-mt-24 bg-[#faf8f3] ${sectionY}`}>
      <div className={container}>
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="offer-heading" className={h2}>
            <KeepHyphenated text={c.offer.title} />
          </h2>
          <p className={`${intro} lg:mt-0 lg:pb-1 max-md:mx-auto max-md:text-center`}>{c.offer.intro}</p>
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-4">
          {c.offer.items.map((item, i) => (
            <Reveal as="li" key={item.key} delay={(i % 2) * 60} className={`${card} flex items-start gap-4 p-4 max-sm:flex-col max-sm:gap-3 sm:p-5`}>
              <Tile Icon={icons[item.icon]} />
              <span className="min-w-0">
                <h3 className={`${display} text-[1rem] leading-snug font-bold text-[#141414] sm:text-[1.08rem]`}>{item.title}</h3>
                <p className="mt-1 text-[0.9rem] leading-[1.55] text-[#5e5e5e]">{item.body}</p>
                <ItemLink item={item} live={live} />
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Offer, "split": heading and an enquiry button on the left, two columns of cards on the right. */
function OfferSplit({ content: c, live }: LiveProps) {
  return (
    <section id="what-we-do" aria-labelledby="offer-heading" className={`scroll-mt-24 bg-[#faf8f3] ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="offer-heading" className={h2}>
            <KeepHyphenated text={c.offer.title} />
          </h2>
          <p className={intro}>{c.offer.intro}</p>
          <JumpLink href="#quote" className={`${lineBtn} mt-7 max-lg:hidden`}>
            Ask about an item <Arrow />
          </JumpLink>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
          {c.offer.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.key}
              delay={(i % 2) * 70}
              className={`${card} flex flex-col p-4 sm:p-5`}
            >
              <span className="flex items-center justify-between">
                <Tile Icon={icons[item.icon]} />
                <span aria-hidden="true" className={`${display} text-[0.75rem] font-bold text-[#b5b5b5] tabular-nums`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className={`${display} mt-4 text-[0.95rem] leading-snug font-bold text-[#141414] sm:mt-5 sm:text-[1.08rem]`}>{item.title}</h3>
              <p className="mt-1.5 text-[0.85rem] leading-[1.5] text-[#5e5e5e] sm:text-[0.92rem]">{item.body}</p>
              <span className="mt-auto">
                <ItemLink item={item} live={live} />
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Related services: cards linking to this service's own item pages. */
export function ChennaiServices({ content: c, live }: LiveProps) {
  if (!c.services) return null;
  return <OfferGrid content={c} live={live} block={c.services} id="related-services" tone="bg-white" />;
}

export function ChennaiCategories({ content: c, live }: LiveProps) {
  if (c.design.offer === "list") return <OfferList content={c} live={live} />;
  if (c.design.offer === "split") return <OfferSplit content={c} live={live} />;
  return <OfferGrid content={c} live={live} />;
}

/* ---------- 6. Industries ---------- */

/** The industry page behind each card's icon, for cards whose link isn't filled in in the CMS. */
const industryPaths: Partial<Record<keyof typeof icons, string>> = {
  banks: "/industries/banks",
  corporates: "/industries/corporates",
  telecom: "/industries/telecom",
  government: "/industries/government",
  manufacturing: "/industries/manufacturing",
  datacentres: "/industries/data-centers",
};

export function ChennaiIndustries({ content: c, live }: LiveProps) {
  if (!c.industries) return null;
  const cross = c.industries.crossLink;
  return (
    <section aria-labelledby="industries-heading" className={`bg-[#f5f6f0] ${sectionY}`}>
      <div className={container}>
        <Centred id="industries-heading" title={c.industries.title}>
          {c.industries.intro}
        </Centred>
        <ul className="mx-auto mt-9 grid max-w-[72rem] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {c.industries.items.map((ind, i) => (
            <Reveal as="li" key={ind.key} delay={(i % 3) * 60} className={`${card} flex items-start gap-4 p-4 max-sm:flex-col max-sm:gap-3 sm:p-5`}>
              <Tile Icon={icons[ind.key]} />
              <div>
                <h3 className={`${display} text-[1rem] font-bold text-[#141414]`}>{ind.title}</h3>
                <p className="mt-1 text-[0.9rem] leading-[1.5] text-[#5e5e5e]">{ind.body}</p>
                <ItemLink item={{ title: ind.title, path: ind.path ?? industryPaths[ind.key] ?? null }} live={live} />
              </div>
            </Reveal>
          ))}
        </ul>
        {live.size > 0 && (
          <div className="mt-10 text-center">
            <Link href="/industries" className={lineBtn}>
              View All Industries <Arrow />
            </Link>
            {cross && live.has(cross.href) && (
              <p className="mt-4 text-[0.9rem] text-[#474747]">
                {cross.lead}{" "}
                <Link href={cross.href} className="font-semibold text-[#1f6b2a] underline underline-offset-2">
                  {cross.label}
                </Link>
                .
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- 7. Certifications ---------- */

const certs = [
  { key: "tnpcb", src: tnpcb, alt: "Tamil Nadu Pollution Control Board (TNPCB)", name: "TNPCB Authorised" },
  { key: "iso14001", src: iso14001, alt: "ISO 14001 Environmental Management System", name: "ISO 14001" },
  { key: "iso9001", src: iso9001, alt: "ISO 9001:2015 Quality Management certified company", name: "ISO 9001:2015" },
  { key: "r2", src: r2, alt: "R2v3 Certified Responsible Recycling", name: "R2v3 Certified" },
] as const;

export function ChennaiCertifications({ content: c, live }: LiveProps) {
  const certifications = c.certifications;
  if (!certifications) return null;
  return (
    <section id="certifications" aria-labelledby="certs-heading" className={`scroll-mt-24 bg-white ${sectionY}`}>
      <div className={container}>
        <Centred id="certs-heading" title={certifications.title}>
          {certifications.intro}
        </Centred>
        <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {certs.map((cert, i) => (
            <Reveal as="li" key={cert.name} delay={i * 70} className={`${card} p-5 text-center sm:p-6`}>
              <Image src={cert.src} alt={cert.alt} sizes="120px" className="mx-auto h-16 w-auto object-contain sm:h-20" />
              <h3 className={`${display} mt-4 text-[1rem] font-bold text-[#141414] sm:text-[1.1rem]`}>{cert.name}</h3>
              <p className="mt-1.5 text-[0.85rem] leading-[1.5] text-[#5e5e5e] sm:text-[0.9rem]">{certifications.notes[cert.key]}</p>
            </Reveal>
          ))}
        </ul>
        {/* The trust link every page carries to the certifications page. */}
        {live.has(certificationsPath) && (
          <div className="mt-10 text-center">
            <Link href={certificationsPath} className={lineBtn}>
              View All Certifications <Arrow />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- 9. FAQs ---------- */

export function ChennaiFaq({ content: c }: Props) {
  const items = c.faq.items;
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];
  const question = (f: (typeof items)[number], open: boolean) => (
    <details key={f.q} name="pillar-faq" open={open} className="group rounded-[1rem] border border-[#e2dfd6] bg-white">
      <summary className={`${display} flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-3.5 text-[1rem] leading-snug font-bold text-[#141414] hover:text-[#0a6a22] [&::-webkit-details-marker]:hidden`}>
        {f.q}
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e5f3d7] text-[#0a5c1f] transition-[background-color,color,transform] duration-300 group-open:rotate-45 group-open:bg-[#0a5c1f] group-open:text-white"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M8 3v10M3 8h10" />
          </svg>
        </span>
      </summary>
      <p className="px-5 pb-5 text-[0.97rem] leading-[1.65] text-[#474747]">{f.a}</p>
    </details>
  );
  return (
    <section id="faq" aria-labelledby="faq-heading" className={`bg-[#f1efe7] ${sectionY}`}>
      <div className={container}>
        <Eyebrow className="mb-4 justify-center">FAQs</Eyebrow>
        <Centred id="faq-heading" title={c.faq.title} />
        <div className="mt-8 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5">
          <div className="space-y-3">{columns[0].map((f, i) => question(f, i === 0))}</div>
          <MoreFaqs>{columns[1].map((f) => question(f, false))}</MoreFaqs>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. Other locations ---------- */

/** Shows only the areas whose own page is live, leaving out the page being shown; hidden when there are none. */
export function ChennaiAreas({ live: livePaths, current }: { live: ReadonlySet<string>; current?: string }) {
  const live = areas.filter((a) => livePaths.has(a.path) && a.path !== current);
  if (live.length === 0) return null;
  return (
    <section aria-labelledby="areas-heading" className="border-t border-[#ebe8e0] bg-[#f8f7f2] py-14 sm:py-16">
      <div className={container}>
        <h2 id="areas-heading" className={`${display} text-[clamp(1.4rem,1.1rem+1vw,1.85rem)] font-bold tracking-[-0.015em] text-[#141414]`}>
          Other Locations We Serve in Chennai
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {live.map((a) => (
            <li key={a.path}>
              <Link
                href={a.path}
                className={`${display} flex items-center gap-2.5 rounded-md border border-[#1f6b2a]/50 bg-white px-4 py-3 text-[0.9rem] font-semibold text-[#1f5f2a] transition-colors hover:border-[#1f6b2a] hover:bg-[#1f6b2a] hover:text-white`}
              >
                <PinIcon className="size-4 shrink-0" strokeWidth={1.8} />
                E-Waste Recycling in {a.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
