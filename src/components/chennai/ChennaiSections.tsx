import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import iso9001 from "@/assets/images/cert-iso9001.webp";
import iso14001 from "@/assets/images/cert-iso14001.webp";
import r2 from "@/assets/images/cert-r2.webp";
import tnpcb from "@/assets/images/cert-tnpcb.webp";
import pickupTeam from "@/assets/images/pickup-team.webp";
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
import electricalWaste from "@/assets/images/art-electrical-waste.webp";
import pcbPile from "@/assets/images/alt-boards-pile.webp";
import solarPanels from "@/assets/images/art-solar-panels.webp";
import itadLaptop from "@/assets/images/art-itad.webp";
import serverRack from "@/assets/images/handle-servers.webp";
import upsBatteries from "@/assets/images/art-ups-batteries.webp";
import certificate from "@/assets/images/art-certificate.webp";
import blancco from "@/assets/images/art-blancco.webp";
import shredding from "@/assets/images/art-shredding.webp";
import storageMedia from "@/assets/images/art-storage-media.webp";
import cubicles from "@/assets/images/art-cubicles.webp";
import serverRoom from "@/assets/images/art-server-room.webp";
import officeMove from "@/assets/images/art-office-move.webp";
import bankBranch from "@/assets/images/art-bank-branch.webp";
import corporateIt from "@/assets/images/art-corporate-it.webp";
import telecomSite from "@/assets/images/art-telecom-site.webp";
import factoryFloor from "@/assets/images/art-factory-floor.webp";
import governmentOffice from "@/assets/images/art-government-office.webp";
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
const sectionY = "py-16 sm:py-20 lg:py-24";
/** Same as the homepage section heading (components/ui/Section.tsx Heading). */
const h2 = `${display} text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance text-[#141414]`;
/** Same as the homepage section intro (Lede). */
const intro = "mt-5 max-w-[38rem] text-[clamp(1rem,0.93rem+0.3vw,1.14rem)] leading-[1.68] text-[#474747]";
const card = "rounded-[0.9rem] border border-[#e6e4dc] bg-white";
/** The homepage buttons. */
const solidBtn = `group ${primaryBtn}`;
const lineBtn = `group ${outlineBtn} bg-white`;
/**
 * The hero's main button, set in the hero font like the homepage hero (its capital Q has no long
 * tail). Phones: it shares a row with the WhatsApp button, so it takes the remaining width and its
 * label may wrap to two lines on narrow screens.
 */
const heroBtn = `${hero} group inline-flex h-12 items-center justify-center gap-3 rounded-lg bg-[#3d9f25] px-7 text-[0.8rem] font-bold tracking-[0.03em] whitespace-nowrap text-white uppercase shadow-[0_12px_24px_-14px_rgba(1,52,28,0.9)] transition-colors hover:bg-[#2f8a1b] xl:h-[3.25rem] xl:text-[0.84rem] max-sm:h-auto max-sm:min-h-12 max-sm:min-w-0 max-sm:flex-1 max-sm:gap-2 max-sm:px-3.5 max-sm:py-2.5 max-sm:tracking-[0.02em] max-sm:text-center max-sm:leading-tight max-sm:whitespace-normal`;
const Arrow = () => (
  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
    →
  </span>
);

function Tile({ Icon, className = "" }: { Icon: Icon; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-11 shrink-0 place-items-center rounded-[0.6rem] bg-[#e8f1e1] text-[#24672e] ${className}`}
    >
      <Icon className="size-[1.35rem]" strokeWidth={1.7} />
    </span>
  );
}

function Centred({ id, title, children }: { id: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-[44rem] text-center">
      <h2 id={id} className={h2}>
        {title}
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
      className={`absolute flex items-center gap-3 rounded-[1rem] bg-white py-2.5 pr-4 pl-2.5 shadow-[0_20px_40px_-20px_rgba(1,52,28,0.55)] ring-1 ring-[#01341c]/6 sm:py-3 sm:pl-3 ${className}`}
    >
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-[0.7rem] bg-[#3d9f25] text-white sm:size-10">
        <I className="size-5" strokeWidth={1.8} />
      </span>
      <span>
        <span className={`${hero} block text-[0.86rem] leading-tight font-bold whitespace-nowrap text-[#141414]`}>{card.title}</span>
        <span className="mt-0.5 block text-[0.76rem] whitespace-nowrap text-[#5e5e5e]">{card.sub}</span>
      </span>
    </div>
  );
}

/**
 * Hero picture: a photo in a large rounded frame with a slanted green shape
 * and a soft glow behind it (after the homepage hero's green bands), a pill
 * at the photo's top-right and two white cards over its top-left and
 * bottom-right corners.
 */
function HeroVisual({ visual }: { visual: PillarContent["visual"] }) {
  return (
    <figure className="relative mx-auto w-full max-w-[40rem] px-3 pt-7 pb-9 sm:px-7">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(55%_55%_at_55%_45%,#dcefd2_0%,rgba(220,239,210,0.4)_50%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-3 left-0 h-[68%] w-[62%] -skew-x-[16deg] rounded-[1.6rem] bg-gradient-to-br from-[#a9d68f] to-[#5fa94a]"
      />
      <div
        aria-hidden="true"
        className="absolute top-2 right-2 h-[45%] w-[38%] skew-x-[-16deg] rounded-[1.4rem] bg-gradient-to-b from-[#d6ecc9] to-transparent"
      />

      <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] shadow-[0_40px_80px_-40px_rgba(1,52,28,0.6)] ring-1 ring-black/5">
        {/* An image uploaded in the CMS replaces the built-in photo. */}
        <Image
          src={visual.image ? mediaUrl(visual.image.url) : heroPhotos[visual.photo]}
          alt={visual.alt}
          fill
          // No blur preview: it loads first (priority), and not every hero photo has one generated.
          priority
          unoptimized={visual.image ? cmsImagesUnoptimized : false}
          sizes="(min-width: 1024px) 52vw, 100vw"
          className={`object-cover ${visual.image ? "object-center" : heroFocus[visual.photo]}`}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        <span
          className={`${hero} absolute top-3 right-3 hidden items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[0.74rem] font-bold text-[#141414] shadow-[0_8px_18px_-10px_rgba(0,0,0,0.5)] sm:inline-flex sm:top-4 sm:right-4`}
        >
          <CheckCircleIcon aria-hidden="true" className="size-3.5 text-[#3d9f25]" strokeWidth={2.2} />
          {visual.pill}
        </span>
      </div>

      <HeroCard card={visual.badge} className="top-0 left-0" />
      <HeroCard card={visual.note} className="right-0 bottom-0" />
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

/** Keeps hyphenated words such as "E-Waste" on one line, so a heading never breaks as "E- / Waste". */
function KeepHyphenated({ text }: { text: string }) {
  return text.split(/(\s+)/).map((part, i) =>
    part.includes("-") ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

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
  return (
    <section aria-labelledby="pillar-heading" className="overflow-hidden bg-white">
      <div className={`${container} pt-6 pb-14 sm:pt-8 lg:pb-20`}>
        <Breadcrumbs current={c.breadcrumb} path={c.path} />

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
            <h1
              id="pillar-heading"
              className={`${hero} text-[clamp(2.2rem,1.3rem+3.2vw,3.6rem)] leading-[1.06] font-bold tracking-[-0.03em] text-balance text-[#141414] max-sm:text-[2rem] max-sm:leading-[1.12]`}
            >
              <KeepHyphenated text={c.h1} />
            </h1>
            <ul className="mt-7 space-y-3">
              {c.heroPoints.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[1rem] text-[#2b2b2b] sm:text-[1.06rem]">
                  <CheckCircleIcon className="size-5 shrink-0 text-[#3d9f25]" strokeWidth={1.8} />
                  {p}
                </li>
              ))}
            </ul>
            {/* Main button and, beside it, a smaller WhatsApp button (white, green outline), on one row. */}
            <div className="mt-8 flex items-stretch gap-2.5 sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3">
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
            <ul className="mt-6 grid grid-cols-[repeat(3,auto)] justify-between gap-x-3 text-[0.78rem] leading-snug font-medium text-[#2b2b2b] sm:flex sm:flex-wrap sm:justify-start sm:gap-x-5 sm:gap-y-2 sm:text-[0.9rem]">
              {c.trustNotes.map((n) => (
                <li key={n} className="flex min-w-0 items-start gap-1 sm:items-center sm:gap-1.5">
                  <CheckCircleIcon aria-hidden="true" className="mt-px size-3.5 shrink-0 text-[#3d9f25] sm:mt-0 sm:size-[1.05rem]" strokeWidth={2} />
                  {/* Non-breaking hyphen keeps "e-waste" on one line. */}
                  {n.replace(/\b(e)-(waste)\b/gi, "$1\u2011$2")}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex max-w-[34rem] flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#ebe8e0] pt-6 max-sm:block">
              <p className={`${display} text-[0.68rem] leading-tight font-bold tracking-[0.1em] text-[#5e5e5e] uppercase`}>
                Certified &amp;
                <br className="max-sm:hidden" /> authorised
              </p>
              <ul
                aria-label="Certifications"
                className="flex flex-wrap items-center gap-5 sm:gap-6 max-sm:mt-4 max-sm:grid max-sm:grid-cols-4 max-sm:gap-0"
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

          <HeroVisual visual={c.visual} />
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
    <section aria-label="SKV in numbers" className="border-y border-[#ebe8e0] bg-[#f8f7f2]">
      <dl className={`${container} grid grid-cols-2 lg:grid-cols-4`}>
        {items.map((s, i) => {
          const I = figureIcons[i];
          return (
            <div
              key={s.label}
              className={`flex items-center gap-4 py-6 lg:justify-center lg:py-8 ${i % 2 === 1 ? "border-l border-[#e2dfd6] pl-5" : ""} ${
                i >= 2 ? "border-t border-[#e2dfd6] lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <I className="size-8 shrink-0 text-[#24672e] max-sm:hidden" strokeWidth={1.4} />
              <div className="flex flex-col-reverse">
                <dt className="mt-1 text-[0.85rem] text-[#474747] sm:text-[0.92rem]">{s.label}</dt>
                <dd className={`${display} text-[clamp(1.6rem,1.2rem+1.2vw,2.1rem)] leading-none font-extrabold tracking-[-0.02em] text-[#1d5e33]`}>
                  {s.value}
                  {s.suffix}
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
/** Why, "tiles": heading, intro and photo on the left, two columns of tiles on the right. */
function WhyTiles({ content: c }: Props) {
  return (
    <section aria-labelledby="why-heading" className={`overflow-hidden bg-white ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 xl:gap-20`}>
        <div className="flex flex-col">
          <Eyebrow>Why choose SKV</Eyebrow>
          <h2 id="why-heading" className={`${h2} mt-5`}>
            {c.why.title}
          </h2>
          <p className={intro}>{c.why.intro}</p>
          {/* A card-coloured panel that grows to fill the column; the photo is scaled to fit inside it, never cropped. */}
          <div className="relative mt-8 hidden min-h-[13rem] flex-1 overflow-hidden rounded-[1rem] border border-[#ebe8e0] bg-[#f8f7f2] lg:block">
            <Image
              src={pickupTeam}
              alt="Two SKV collection staff loading old computers into an e-waste pickup truck"
              fill
              sizes="(min-width: 1024px) 36vw, 1px"
              className="object-contain p-4 mix-blend-multiply xl:p-5"
            />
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
                <div className="group h-full rounded-[1rem] border border-[#ebe8e0] bg-[#f8f7f2] p-5 transition-[background-color,border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#3d9f25]/35 hover:bg-white hover:shadow-[0_24px_48px_-28px_rgba(1,52,28,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 max-sm:p-4 sm:p-6 xl:p-7">
                  <div className="flex shrink-0 items-start justify-between">
                    <span
                      aria-hidden="true"
                      className="grid size-10 place-items-center rounded-[0.75rem] bg-[#e5f3d7] text-[#1d5e33] transition-colors duration-300 group-hover:bg-[#3d9f25] group-hover:text-white sm:size-14 sm:rounded-[0.85rem]"
                    >
                      <I className="size-5 sm:size-7" strokeWidth={1.6} />
                    </span>
                    <span aria-hidden="true" className={`${display} text-[0.78rem] font-bold tracking-[0.08em] text-[#b5b5b5] tabular-nums max-sm:hidden`}>
                      0{i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className={`${display} mt-3.5 text-[0.98rem] leading-snug font-bold text-[#141414] sm:mt-6 sm:text-[1.18rem]`}>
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

/** Steps, "cards": three cards joined by arrows. */
function StepsCards({ content: c }: Props) {
  return (
    <section id="how-it-works" aria-labelledby="steps-heading" className={`border-y border-[#ebe8e0] bg-[#f8f7f2] ${sectionY}`}>
      <div className={container}>
        <div className="text-center">
          <p className={`${display} inline-block rounded-full bg-[#e3efdc] px-4 py-1.5 text-[0.7rem] font-bold tracking-[0.08em] text-[#1f5f2a] uppercase`}>
            How it works
          </p>
        </div>
        <div className="mt-5">
          <Centred id="steps-heading" title={c.steps.title}>
            {c.steps.intro}
          </Centred>
        </div>

        <ol className="mt-12 grid gap-4 lg:mt-14 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center lg:gap-6">
          {c.steps.items.map((s, i) => (
            <li key={s.title} className="contents">
              {i > 0 && (
                <span aria-hidden="true" className="hidden text-center text-[1.3rem] text-[#8f8f8f] lg:block">
                  →
                </span>
              )}
              <Reveal delay={i * 90} className={`${card} h-full p-6 sm:p-7`}>
                <span className={`${display} grid size-11 place-items-center rounded-full bg-[#3d9f25] text-[1.05rem] font-bold text-white`}>
                  {i + 1}
                </span>
                <h3 className={`${display} mt-5 text-[1.15rem] font-bold text-[#141414]`}>{s.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.6] text-[#474747]">{s.body}</p>
                <JumpLink href={s.link.href} className={`${display} group mt-4 inline-flex items-center gap-2 text-[0.88rem] font-bold text-[#1f6b2a] hover:text-[#141414]`}>
                  {s.link.label} <Arrow />
                </JumpLink>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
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
  tone = "bg-white",
}: LiveProps & { block?: PillarContent["offer"]; id?: string; tone?: string }) {
  const width = tileWidth[tileColumns(block.items.length)];
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-24 ${tone} ${sectionY}`}>
      <div className={container}>
        <h2 id={`${id}-heading`} className={h2}>
          {block.title}
        </h2>
        <p className={intro}>{block.intro}</p>
        <ul className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-5">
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
              {c.why.title}
            </h2>
          </div>
          <div className="max-md:text-center">
            <p className="text-[clamp(1rem,0.93rem+0.3vw,1.1rem)] leading-[1.7] text-white/75">{c.why.intro}</p>
          </div>
        </div>
        <ul className={`mt-12 grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8 lg:mt-16 ${n % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"} lg:gap-x-10`}>
          {c.why.reasons.map((r, i) => {
            const I = icons[r.icon];
            return (
              <Reveal as="li" key={r.title} delay={(i % 4) * 70} className="border-t border-white/15 pt-6">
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
        <div className="mt-12 flex justify-center lg:mt-14">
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
            {c.why.title}
          </h2>
          <p className={intro}>{c.why.intro}</p>
          <JumpLink href="#quote" className={`${solidBtn} mt-8 max-lg:hidden`}>
            {c.primaryCta} <Arrow />
          </JumpLink>
        </div>
        <ol className="border-t border-[#e6e4dc]">
          {c.why.reasons.map((r, i) => {
            const I = icons[r.icon];
            return (
              <Reveal as="li" key={r.title} delay={(i % 4) * 60} className="group flex gap-4 border-b border-[#e6e4dc] py-5 sm:gap-6 sm:py-7">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-[#3d9f25] text-[#2f8a1b] transition-colors duration-300 group-hover:bg-[#3d9f25] group-hover:text-white sm:size-14"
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

const stepsPill = `${display} inline-block rounded-full bg-[#e3efdc] px-4 py-1.5 text-[0.7rem] font-bold tracking-[0.08em] text-[#1f5f2a] uppercase`;
const stepLink = `${display} group mt-4 inline-flex items-center gap-2 text-[0.88rem] font-bold text-[#1f6b2a] hover:text-[#141414]`;

/** Steps, "line": open steps joined by a line through their numbers (a vertical line on phones). */
function StepsLine({ content: c }: Props) {
  return (
    <section id="how-it-works" aria-labelledby="steps-heading" className={`border-y border-[#ebe8e0] bg-[#f8f7f2] ${sectionY}`}>
      <div className={container}>
        <div className="text-center">
          <p className={stepsPill}>How it works</p>
        </div>
        <div className="mt-5">
          <Centred id="steps-heading" title={c.steps.title}>
            {c.steps.intro}
          </Centred>
        </div>
        <ol className="relative mt-12 grid gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-10">
          <span aria-hidden="true" className="absolute top-7 right-[16%] left-[16%] hidden h-0.5 bg-gradient-to-r from-[#3d9f25] via-[#a6dd86] to-[#3d9f25] lg:block" />
          <span aria-hidden="true" className="absolute top-4 bottom-4 left-7 w-0.5 bg-gradient-to-b from-[#3d9f25] to-[#cfe6c2] lg:hidden" />
          {c.steps.items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="relative grid grid-cols-[auto_1fr] gap-x-5 lg:block lg:text-center">
              <span
                className={`${display} relative grid size-14 place-items-center rounded-full bg-white text-[1.25rem] font-extrabold text-[#2f8a1b] shadow-[0_12px_28px_-14px_rgba(1,52,28,0.5)] ring-2 ring-[#3d9f25] lg:mx-auto`}
              >
                {i + 1}
              </span>
              <span className="pt-2 lg:block lg:pt-0">
                <h3 className={`${display} text-[1.1rem] font-bold text-[#141414] lg:mt-6 lg:text-[1.2rem]`}>{s.title}</h3>
                <p className="mx-auto mt-2 max-w-[22rem] text-[0.95rem] leading-[1.6] text-[#474747]">{s.body}</p>
                <JumpLink href={s.link.href} className={stepLink}>
                  {s.link.label} <Arrow />
                </JumpLink>
              </span>
            </Reveal>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <JumpLink href="#quote" className={solidBtn}>
            {c.primaryCta} <Arrow />
          </JumpLink>
        </div>
      </div>
    </section>
  );
}

/** Steps, "split": heading and button on the left, steps as large-number rows on the right. */
function StepsSplit({ content: c }: Props) {
  return (
    <section id="how-it-works" aria-labelledby="steps-heading" className={`border-y border-[#ebe8e0] bg-[#f8f7f2] ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start max-md:text-center">
          <p className={stepsPill}>How it works</p>
          <h2 id="steps-heading" className={`${h2} mt-5`}>
            {c.steps.title}
          </h2>
          <p className={intro}>{c.steps.intro}</p>
          <JumpLink href="#quote" className={`${solidBtn} mt-8 max-lg:hidden`}>
            {c.primaryCta} <Arrow />
          </JumpLink>
        </div>
        <ol className="space-y-4">
          {c.steps.items.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 90}
              className="flex gap-5 rounded-[1.1rem] bg-white p-6 shadow-[0_20px_44px_-36px_rgba(1,52,28,0.6)] ring-1 ring-[#e6e4dc] sm:gap-7 sm:p-7"
            >
              <span aria-hidden="true" className={`${display} w-10 shrink-0 text-[2.6rem] leading-[0.9] font-extrabold text-[#3d9f25] sm:w-14 sm:text-[3.2rem]`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <h3 className={`${display} text-[1.1rem] font-bold text-[#141414] sm:text-[1.2rem]`}>{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-[1.6] text-[#474747]">{s.body}</p>
                <JumpLink href={s.link.href} className={stepLink}>
                  {s.link.label} <Arrow />
                </JumpLink>
              </span>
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

/** An item's VIEW DETAILS link, shown once the item's own page is live. */
function ItemLink({ item, live }: { item: { path: string | null; title: string }; live: ReadonlySet<string> }) {
  if (!item.path || !live.has(item.path)) return null;
  return (
    <Link
      href={item.path}
      className={`${display} group mt-3 inline-flex items-center gap-2 text-[0.75rem] font-bold tracking-[0.05em] text-[#1f6b2a] uppercase hover:text-[#141414]`}
    >
      View details <Arrow />
      <span className="sr-only">: {item.title}</span>
    </Link>
  );
}

/** Offer, "list": heading beside the intro, items in a ruled two-column list without boxes. */
function OfferList({ content: c, live }: LiveProps) {
  return (
    <section id="what-we-do" aria-labelledby="offer-heading" className={`scroll-mt-24 bg-white ${sectionY}`}>
      <div className={container}>
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="offer-heading" className={h2}>
            {c.offer.title}
          </h2>
          <p className={`${intro} lg:mt-0 lg:pb-1 max-md:mx-auto max-md:text-center`}>{c.offer.intro}</p>
        </div>
        <ul className="mt-10 grid border-t border-[#e6e4dc] sm:grid-cols-2 sm:gap-x-10 lg:mt-12 lg:gap-x-16">
          {c.offer.items.map((item, i) => (
            <Reveal as="li" key={item.key} delay={(i % 2) * 60} className="flex items-start gap-4 border-b border-[#e6e4dc] py-5 sm:py-6">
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
    <section id="what-we-do" aria-labelledby="offer-heading" className={`scroll-mt-24 bg-white ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="offer-heading" className={h2}>
            {c.offer.title}
          </h2>
          <p className={intro}>{c.offer.intro}</p>
          <JumpLink href="#quote" className={`${lineBtn} mt-8 max-lg:hidden`}>
            Ask about an item <Arrow />
          </JumpLink>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
          {c.offer.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.key}
              delay={(i % 2) * 70}
              className="flex flex-col rounded-[1rem] bg-[#f8f7f2] p-4 ring-1 ring-[#ebe8e0] transition-colors duration-300 hover:bg-white hover:ring-[#3d9f25]/40 sm:p-6"
            >
              <span className="flex items-center justify-between">
                <Tile Icon={icons[item.icon]} className="bg-white" />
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
  return <OfferGrid content={c} live={live} block={c.services} id="related-services" tone="bg-[#faf8f3]" />;
}

export function ChennaiCategories({ content: c, live }: LiveProps) {
  if (c.design.offer === "list") return <OfferList content={c} live={live} />;
  if (c.design.offer === "split") return <OfferSplit content={c} live={live} />;
  return <OfferGrid content={c} live={live} />;
}

/* ---------- 6. Industries ---------- */

export function ChennaiIndustries({ content: c, live }: LiveProps) {
  if (!c.industries) return null;
  const cross = c.industries.crossLink;
  return (
    <section aria-labelledby="industries-heading" className={`border-y border-[#ebe8e0] bg-[#f8f7f2] ${sectionY}`}>
      <div className={container}>
        <Centred id="industries-heading" title={c.industries.title}>
          {c.industries.intro}
        </Centred>
        <ul className="mx-auto mt-12 grid max-w-[66rem] gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {c.industries.items.map((ind, i) => (
            <Reveal as="li" key={ind.key} delay={(i % 3) * 60} className={`${card} flex items-start gap-4 p-5`}>
              <Tile Icon={icons[ind.key]} />
              <div>
                <h3 className={`${display} text-[1rem] font-bold text-[#141414]`}>{ind.title}</h3>
                <p className="mt-1 text-[0.9rem] leading-[1.5] text-[#5e5e5e]">{ind.body}</p>
                <ItemLink item={ind} live={live} />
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
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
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
  return (
    <section id="faq" aria-labelledby="faq-heading" className={`bg-white ${sectionY}`}>
      <div className={container}>
        <h2 id="faq-heading" className={h2}>
          {c.faq.title}
        </h2>
        <div className="mt-10 grid gap-x-10 lg:grid-cols-2">
          {columns.map((col, ci) => (
            <div key={ci}>
              {col.map((f, i) => (
                <details key={f.q} name="pillar-faq" open={ci === 0 && i === 0} className="group border-b border-[#e2dfd6]">
                  <summary
                    className={`${display} flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-[0.98rem] leading-snug font-bold text-[#141414] hover:text-[#1f6b2a] [&::-webkit-details-marker]:hidden`}
                  >
                    {f.q}
                    <span aria-hidden="true" className="text-[1.2rem] leading-none text-[#1f6b2a] transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="-mt-1 pb-5 text-[0.95rem] leading-[1.65] text-[#474747]">{f.a}</p>
                </details>
              ))}
            </div>
          ))}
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
