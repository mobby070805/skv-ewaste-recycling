import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import iso9001 from "@/assets/images/cert-iso9001.webp";
import iso14001 from "@/assets/images/cert-iso14001.webp";
import r2 from "@/assets/images/cert-r2.webp";
import tnpcb from "@/assets/images/cert-tnpcb.webp";
import logo from "@/assets/images/skv-logo.webp";
import { HeroDevicesEdges, HeroDevicesRow, HeroDevicesScatter } from "@/components/landing/HeroDevicesArt";
import { HeroScene } from "@/components/landing/HeroScene";
import { LandingContactBar, LandingHeaderShadow, LandingTracking } from "@/components/landing/LandingClient";
import { QuoteDialog } from "@/components/landing/QuoteDialog";
import {
  AcIcon,
  AwardIcon,
  BankIcon,
  BatteryIcon,
  BuildingIcon,
  CalendarCheckIcon,
  CheckCircleIcon,
  ClipboardCheckIcon,
  ChevronIcon,
  ChipIcon,
  DesktopIcon,
  DocumentIcon,
  DriveEraseIcon,
  FactoryIcon,
  FridgeIcon,
  GovernmentIcon,
  LaptopIcon,
  LayersIcon,
  LockIcon,
  MagnetIcon,
  MobileIcon,
  PhoneIcon,
  PinIcon,
  PlugIcon,
  PrinterIcon,
  RackIcon,
  RecycleIcon,
  RouterIcon,
  SearchCheckIcon,
  ServerIcon,
  ShieldIcon,
  ShredIcon,
  SolarIcon,
  TagIcon,
  ToolsIcon,
  TowerIcon,
  TruckIcon,
  TvIcon,
  UsersIcon,
  WarehouseIcon,
  WasherIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { LeadForm } from "@/components/ui/LeadForm";
import { MobileLabel } from "@/components/ui/MobileLabel";
import { cmsImagesUnoptimized } from "@/lib/cms";
import type { LandingIcon, LandingPage as Content } from "@/lib/landing-pages";
import { getSettings, whatsappLink } from "@/lib/settings";
import { JumpLink } from "@/components/ui/JumpLink";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const HomeIcon: Icon = (p) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M3.5 10.5 12 3.5l8.5 7M5.5 9v11.5h13V9" />
    <path d="M10 20.5v-6h4v6" />
  </svg>
);

const ShopIcon: Icon = (p) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M4 9.5 5.5 4h13L20 9.5a2.7 2.7 0 0 1-5.3 0 2.7 2.7 0 0 1-5.4 0 2.7 2.7 0 0 1-5.3 0Z" />
    <path d="M5 11.5v9h14v-9M9.5 20.5v-5h5v5" />
  </svg>
);

const RupeeIcon: Icon = (p) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M8.5 7.5h7M8.5 10.5h7M11 7.5c2.2 0 3.2 1.3 3.2 3s-1.3 3-3.7 3H8.5l5.5 4" />
  </svg>
);

const icons: Record<LandingIcon, Icon> = {
  desktop: DesktopIcon,
  laptop: LaptopIcon,
  tv: TvIcon,
  mobile: MobileIcon,
  battery: BatteryIcon,
  ac: AcIcon,
  fridge: FridgeIcon,
  washer: WasherIcon,
  printer: PrinterIcon,
  plug: PlugIcon,
  chip: ChipIcon,
  solar: SolarIcon,
  home: HomeIcon,
  shop: ShopIcon,
  office: BuildingIcon,
  search: SearchCheckIcon,
  tag: TagIcon,
  lock: LockIcon,
  shield: ShieldIcon,
  certified: AwardIcon,
  warehouse: WarehouseIcon,
  recycle: RecycleIcon,
  rupee: RupeeIcon,
  truck: TruckIcon,
  server: ServerIcon,
  router: RouterIcon,
  rack: RackIcon,
  tower: TowerIcon,
  magnet: MagnetIcon,
  erase: DriveEraseIcon,
  shred: ShredIcon,
  document: DocumentIcon,
  calendar: CalendarCheckIcon,
  layers: LayersIcon,
  tools: ToolsIcon,
  bank: BankIcon,
  factory: FactoryIcon,
  government: GovernmentIcon,
  users: UsersIcon,
};

/** Certification marks, named as on the homepage. */
const certs = [
  { src: iso9001, alt: "ISO 9001:2015 Quality Management certified company", name: "ISO 9001", desc: "Quality Management" },
  { src: iso14001, alt: "ISO 14001 Environmental Management System", name: "ISO 14001", desc: "Environmental Management" },
  { src: r2, alt: "R2v3 Certified Responsible Recycling", name: "R2 Certified", desc: "Responsible Recycling" },
  { src: tnpcb, alt: "Tamil Nadu Pollution Control Board (TNPCB)", name: "TNPCB", desc: "Authorised Collector" },
];

/** Icons for the four key figures, as in the homepage's strip. */
const statIcons: Icon[] = [ClipboardCheckIcon, UsersIcon, BuildingIcon, PinIcon];

/** Page width: narrower than the main site, so lines stay short and the form stays close. */
const frame = "mx-auto w-full max-w-[76rem] px-5 sm:px-8";
const heroFont = "font-[family-name:var(--font-hero)]";
const h2 = "font-display text-[clamp(1.7rem,1.15rem+2vw,2.6rem)] leading-[1.12] font-extrabold tracking-[-0.02em] text-balance";
const lede = "mt-3 text-[1rem] leading-[1.65] text-[#4a4a4a] sm:text-[1.06rem]";
/** Amber is kept for the quote buttons alone, so the one action that matters stands out from the green page. */
const cta =
  `${heroFont} inline-flex h-[3.4rem] items-center justify-center gap-2.5 rounded-xl bg-[#ffb81c] px-7 text-[1rem] font-extrabold text-[#10231a] shadow-[0_16px_30px_-14px_rgba(160,105,0,0.75)] transition-colors hover:bg-[#ffa800]`;

/**
 * An ad landing page: one service, one goal. A header with no menu, the form
 * beside the opening pitch, short persuasive sections that each end in a
 * button to the form, and on phones a Call / WhatsApp / Quote bar that
 * never leaves the screen. The four-field form is on the first
 * screen; buttons further down open the same form in a pop-up. No links lead away except the legal pages.
 */
export async function LandingPageView({ page }: { page: Content }) {
  const s = await getSettings();
  const wa = whatsappLink(s, page.whatsappText);
  const head = s.offices.find((o) => o.headOffice) ?? s.offices[0];
  const stats = s.stats.slice(0, 4);
  const customers = stats.find((x) => /customer|client/i.test(x.label));
  /** Short proof line between the pitch and the form. */
  const proof = ["TNPCB authorised", "Free quote", ...(customers ? [`${customers.value}${customers.suffix} customers`] : [])];
  // Drawn-art pages centre the hero words between floating devices.
  const art = page.hero.art;
  const centred = art !== undefined;
  // Tamil Nadu pages: split the accent around "Tamil Nadu" (before, name, after); an accent without the place name is all green.
  const tnAt = page.region === "tamilnadu" ? page.hero.accent.indexOf("Tamil Nadu") : -1;
  const tnAccent =
    page.region !== "tamilnadu"
      ? null
      : tnAt >= 0
        ? [page.hero.accent.slice(0, tnAt), "Tamil Nadu", page.hero.accent.slice(tnAt + "Tamil Nadu".length)]
        : ["", page.hero.accent, ""];

  return (
    <>
      <LandingHeaderShadow />
      <LandingTracking />
      <header
        id="lp-header"
        className="sticky top-0 z-40 border-b border-transparent bg-white/92 backdrop-blur transition-shadow data-[scrolled]:border-[#ebe8e0] data-[scrolled]:shadow-[0_10px_30px_-22px_rgba(1,52,28,0.5)]"
      >
        <div className={`${frame} flex h-14 items-center justify-between gap-4 sm:h-16 lg:h-[4.6rem]`}>
          <Image src={logo} alt={s.legalName} priority unoptimized className="h-8 w-auto sm:h-9 lg:h-10" />
          {/* The phone number is always in reach; wider screens add the quote button (phones have it in the bottom bar). */}
          <div className="flex items-center gap-3">
            <a
              href={s.phoneHref}
              data-lp-place="header"
              className={`${heroFont} inline-flex h-11 items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0a5c1f] px-3.5 text-[0.82rem] font-bold whitespace-nowrap text-[#0a5c1f] transition-colors hover:bg-[#0a5c1f] hover:text-white sm:px-5 sm:text-[0.9rem]`}
            >
              <PhoneIcon className="size-4 shrink-0" strokeWidth={2} />
              <span className="max-[359px]:sr-only">{s.phoneDisplay}</span>
            </a>
            <JumpLink href="#quote" className={`${heroFont} inline-flex h-11 items-center justify-center rounded-full bg-[#ffb81c] px-6 text-[0.88rem] font-extrabold whitespace-nowrap text-[#10231a] transition-colors hover:bg-[#ffa800] max-md:hidden`}>
              {page.form.submit}
            </JumpLink>
          </div>
        </div>
      </header>

      <main>
        {/* Hero. Phones: headline, picture, form (the order the client asked for), then the intro and the three points. Desktop: words and picture left, form right. */}
        <section
          aria-labelledby="lp-title"
          className={`relative overflow-hidden ${centred ? "bg-[linear-gradient(180deg,#e8f5e1_0%,#f3faef_70%,#f7fbf4_100%)]" : "bg-white"}`}
        >
          {/* Picture pages: plain white, so the green buttons stand out. Drawn-art pages: light mint, with devices floating around centred words. */}
          {art && <HeroDevicesScatter art={art} />}
          {art && <HeroDevicesEdges art={art} />}

          {/* Below lg the two left-hand blocks dissolve ("contents") so their parts can be ordered around the form; the picture stays small there to keep the button high. */}
          <div
            className={`${frame} relative grid grid-cols-1 items-center gap-x-12 pt-3 pb-4 sm:pt-10 sm:pb-12 ${
              centred ? "lg:max-w-[48rem] lg:pt-14 lg:pb-20" : "lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-x-24 lg:pt-10 lg:pb-14"
            }`}
          >
            {/* Phones and tablets: centred, in line with the image, tiles and buttons below; desktop: left beside the image. */}
            <div className={centred ? "relative text-center" : "text-center max-lg:contents lg:relative lg:col-start-1 lg:row-start-1 lg:text-left"}>
              {/* Drawn-art pages: a trust pill with a live dot above the headline. */}
              {centred && page.hero.badge && (
                <p className="mb-4 inline-flex items-center gap-2 max-lg:hidden rounded-full bg-white/85 px-3 py-1 text-[0.7rem] font-bold tracking-[0.04em] text-[#0a5c1f] uppercase shadow-[0_8px_20px_-12px_rgba(1,52,28,0.5)] ring-1 ring-[#cfe8c2] sm:mb-4 sm:px-4 sm:py-1.5 sm:text-[0.78rem]">
                  <span aria-hidden="true" className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#3d9f25] opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-2 rounded-full bg-[#3d9f25]" />
                  </span>
                  {page.hero.badge}
                </p>
              )}
              <h1
                id="lp-title"
                className={`${heroFont} leading-[1.07] ${
                  centred ? "text-[1.7rem] min-[400px]:text-[1.85rem] sm:text-[clamp(2rem,0.9rem+3.6vw,3.6rem)] lg:text-[clamp(2.6rem,1.2rem+2.6vw,3.4rem)]" : "text-[clamp(1.75rem,9vw,2.6rem)] sm:text-[3.2rem] lg:text-[clamp(2.7rem,1rem+2.9vw,3.7rem)]"
                } relative font-extrabold tracking-[-0.03em] text-balance ${centred ? "text-[#1c1c1c]" : "text-white max-lg:z-10 max-lg:order-1 lg:text-[#1c1c1c]"}`}
              >
                {page.hero.title}{" "}
                {tnAccent ? (
                  // Tamil Nadu pages: a short two-line headline, the place line below; no swoosh, only the place name in green.
                  <span className="block">
                    {tnAccent[0]}
                    <span className={centred ? "text-[#0a5c1f]" : "text-[#a6e588] lg:text-[#0a5c1f]"}>{tnAccent[1]}</span>
                    {tnAccent[2]}
                  </span>
                ) : (
                <span
                  className={`relative inline-block ${
                    centred ? "bg-[linear-gradient(100deg,#0a5c1f_10%,#3d9f25_55%,#0a5c1f_95%)] bg-clip-text text-transparent" : "text-[#a6e588] lg:text-[#0a5c1f]"
                  }`}
                >
                  {page.hero.accent}
                  <svg aria-hidden="true" viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-2 left-[8%] h-[0.28em] w-[88%] text-[#7cc35d]">
                    <path d="M3 10C55 3 130 2 197 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
                )}
              </h1>
              <p className={`relative mx-auto mt-2.5 max-w-[34rem] text-[0.95rem] leading-[1.45] text-[#2b2b2b] sm:mt-5 sm:leading-[1.55] sm:text-[1.15rem] ${centred ? "" : "max-lg:order-4 max-lg:mt-5 lg:mx-0"}`}>{page.hero.intro}</p>
              <ul className={`relative mt-2.5 flex flex-wrap justify-center gap-x-2 gap-y-1 text-[0.72rem] min-[400px]:gap-x-3 min-[400px]:text-[0.78rem] font-semibold sm:mt-4 sm:gap-x-5 text-[#1f4a2c] sm:text-[0.95rem] ${centred ? "" : "max-lg:order-5 lg:justify-start"}`}>
                {proof.map((t) => (
                  <li key={t} className="inline-flex items-center gap-1 whitespace-nowrap">
                    <CheckCircleIcon className="size-3.5 shrink-0 text-[#3d9f25] sm:size-[1.15rem]" strokeWidth={2.2} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* The form itself, not a button to it. Desktop: it sits on a dark green panel that fills the right of the hero. */}
            <div
              id="lp-hero-form"
              className={`relative mx-auto mt-3 w-full max-w-[27rem] sm:mt-7 ${
                centred ? "" : "max-lg:order-3 lg:before:absolute lg:before:-top-[20rem] lg:before:-right-[50vw] lg:before:-bottom-[40rem] lg:before:-left-12 lg:before:bg-[linear-gradient(180deg,#01341c_30%,#0a5c1f)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-start"
              }`}
            >
              <div className="relative rounded-[1.25rem] bg-white p-4 shadow-[0_26px_50px_-20px_rgba(1,30,16,0.65)] ring-1 ring-[#cfe8c2] sm:p-6">
              <h2 className={`${heroFont} text-[1.12rem] leading-tight font-extrabold tracking-[-0.01em] text-[#141414] sm:text-[1.4rem]`}>{page.form.title}</h2>
              <p className="mt-2 text-[0.95rem] leading-[1.5] text-[#4a4a4a] max-sm:hidden">{page.form.intro}</p>
              <div className="mt-2.5 sm:mt-4">
                <LeadForm defaultService={page.service} submitLabel={page.form.submit} compact />
              </div>
              <p className="mt-2.5 flex items-start gap-1.5 text-[0.8rem] leading-[1.4] text-[#4a4a4a] sm:text-[0.85rem]">
                <ShieldIcon className="mt-px size-4 shrink-0 text-[#0a5c1f]" strokeWidth={1.8} />
                {page.form.note}
              </p>
              {/* Phones have these in the bottom bar. */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#ebe8e0] pt-4 max-md:hidden">
                <a href={s.phoneHref} data-lp-place="form" className={`${heroFont} flex h-11 items-center justify-center gap-2 rounded-lg border-[1.5px] border-[#0a5c1f] text-[0.88rem] font-bold text-[#0a5c1f] transition-colors hover:bg-[#0a5c1f] hover:text-white`}>
                  <PhoneIcon className="size-4" strokeWidth={2} /> Call us
                </a>
                <a href={wa} target="_blank" rel="noopener noreferrer" data-lp-place="form" className={`${heroFont} flex h-11 items-center justify-center gap-2 rounded-lg border-[1.5px] border-[#0a5c1f] text-[0.88rem] font-bold text-[#0a5c1f] transition-colors hover:bg-[#0a5c1f] hover:text-white`}>
                  <WhatsAppIcon className="size-[1.15rem]" /> WhatsApp
                </a>
              </div>
              </div>
            </div>

            <div className={centred ? "mx-auto w-full max-w-[40rem]" : "max-lg:contents lg:relative lg:col-start-1 lg:row-start-2 lg:mt-6"}>
            {/* Phones and tablets: a dark green band runs behind the headline and picture and on under the top of the form card. */}
            <div className={centred ? undefined : "relative mt-3 max-lg:order-2 max-lg:before:absolute max-lg:before:-inset-x-[50vw] max-lg:before:-top-[30rem] max-lg:before:-bottom-28 max-lg:before:bg-[linear-gradient(180deg,#01341c_60%,#0a5c1f)] sm:mt-6 lg:mt-0"}>
            {/* A drawn scene for the service (HeroScene), unless a picture was uploaded for this page in the CMS. */}
            {art ? (
              <HeroDevicesRow art={art} label={page.hero.imageAlt} />
            ) : page.hero.uploaded && page.hero.image ? (
              <Image
                src={page.hero.image}
                alt={page.hero.imageAlt}
                unoptimized={cmsImagesUnoptimized}
                priority
                quality={85}
                sizes="(min-width: 640px) 34rem, 18rem"
                className="relative mx-auto h-[7.5rem] w-auto max-w-full rounded-2xl object-cover sm:h-[14rem] sm:rounded-[1.75rem] lg:mx-0 lg:h-auto lg:w-full lg:max-w-[36rem]"
              />
            ) : (
              <HeroScene region={page.region} slug={page.slug} className="relative mx-auto block w-full max-w-[36rem] lg:mx-0" />
            )}
            </div>

            <div className={centred ? undefined : "max-lg:order-6"}>
              {tnAccent ? (
                // Tamil Nadu pages: the three points as plain ticks on one line (phones and desktop show the titles only, so they fit beside the picture).
                <ul className="mt-3 flex flex-nowrap justify-center gap-x-3.5 max-[400px]:gap-x-2.5 sm:mt-5 sm:gap-x-6 lg:mt-7 lg:justify-start">
                  {page.hero.pillars.map(({ title, sub }) => (
                    <li key={title} className="flex items-center gap-1.5 text-[0.86rem] leading-tight whitespace-nowrap max-[400px]:gap-1 max-[400px]:text-[0.78rem] text-[#141414] sm:text-[1rem]">
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 text-[#3d9f25] sm:size-[1.15rem]">
                        <path d="m4.5 12.5 5 5L19.5 7" />
                      </svg>
                      <span>
                        <span className={`${heroFont} font-bold`}>{title}</span>
                        <span className="text-[#3a3a3a] max-sm:hidden lg:hidden"> {sub.toLowerCase()}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
              <ul className="mt-2.5 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-4 lg:max-w-[34rem]">
                {page.hero.pillars.map(({ icon, title, sub }) => {
                  const I = icons[icon];
                  return (
                    <li
                      key={title}
                      className="flex flex-col items-center rounded-2xl bg-white px-1 py-1.5 text-center shadow-[0_0_0_1px_#edf0e8,0_18px_34px_-24px_rgba(1,52,28,0.45)] sm:px-3 sm:py-3"
                    >
                      <I className="size-6 text-[#0a5c1f] sm:size-8" strokeWidth={1.7} />
                      <p className={`${heroFont} mt-1.5 text-[0.76rem] leading-tight font-bold text-[#141414] sm:mt-2.5 sm:text-[1rem]`}>{title}</p>
                      <p className="mt-0.5 text-[0.7rem] leading-tight text-[#3a3a3a] sm:text-[0.92rem]">{sub}</p>
                    </li>
                  );
                })}
              </ul>
              )}

              {/* Drawn-art pages: three short promises under the buttons. */}
              {centred && page.hero.assurance && (
                <ul className="mt-2.5 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[0.72rem] font-semibold text-[#2b4a35] sm:mt-4 sm:gap-x-5 sm:text-[0.86rem]">
                  {page.hero.assurance.map((a) => (
                    <li key={a} className="inline-flex items-center gap-1">
                      <CheckCircleIcon className="size-[0.95rem] text-[#3d9f25] sm:size-[1.1rem]" strokeWidth={2.2} />
                      {a}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            </div>
          </div>
        </section>

        {/* Certifications (logos and names) and the key figures, as on the homepage's phone layout. */}
        <section aria-label="Certifications and key values" className="bg-[#faf8f3] pt-3 pb-10 sm:py-14">
          <div className={`${frame} grid items-center gap-8 lg:grid-cols-2 lg:gap-12`}>
            <div>
              <MobileLabel>Our Certifications</MobileLabel>
              <ul className="mt-3 grid grid-cols-4 sm:mt-5">
                {certs.map((c, i) => (
                  <li
                    key={c.name}
                    className={`relative flex flex-col items-center px-1 text-center ${
                      i > 0 ? "before:absolute before:top-2 before:bottom-2 before:left-0 before:w-px before:bg-[#e2dfd6]" : ""
                    }`}
                  >
                    <Image src={c.src} alt={c.alt} sizes="120px" className="h-10 w-auto object-contain sm:h-[3.8rem]" />
                    <p className={`${heroFont} mt-1.5 text-[0.78rem] leading-tight font-bold whitespace-nowrap sm:mt-2.5 text-[#141414] max-[380px]:text-[0.7rem] sm:text-[0.9rem]`}>{c.name}</p>
                    <p className="mt-1 text-[0.66rem] leading-snug font-medium text-[#474747] sm:text-[0.78rem]">{c.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#edf3e4] px-2 pt-5 pb-5 sm:px-4">
              <MobileLabel>Our Key Values</MobileLabel>
              <ul className="mt-4 grid grid-cols-4">
                {stats.map((st, i) => {
                  const I = statIcons[i % statIcons.length];
                  return (
                    <li
                      key={st.label}
                      className={`relative flex flex-col items-center px-1 text-center ${
                        i > 0 ? "before:absolute before:top-1 before:bottom-1 before:left-0 before:w-px before:bg-[#d3dccb]" : ""
                      }`}
                    >
                      <I className="size-8 text-[#2c8a35]" strokeWidth={1.5} />
                      <p className={`${heroFont} mt-2 text-[1.2rem] leading-none font-extrabold tracking-[-0.02em] text-[#141414] sm:text-[1.45rem]`}>
                        {st.value}
                        {st.suffix}
                      </p>
                      <p className="mt-1.5 text-[0.7rem] leading-snug font-medium text-[#2b2b2b] sm:text-[0.8rem]">{st.label}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* What we collect */}
        <section aria-labelledby="lp-items" className="bg-white py-10 sm:py-16 lg:py-20">
          <div className={frame}>
            <div className="mx-auto max-w-[40rem] text-center">
              <h2 id="lp-items" className={`${h2} text-[#141414]`}>{page.items.title}</h2>
              <p className={lede}>{page.items.intro}</p>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-9 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
              {page.items.list.map(({ icon, label }) => {
                const I = icons[icon];
                return (
                  <li
                    key={label}
                    className="flex items-center gap-2.5 rounded-2xl border border-[#ebe8e0] bg-[#faf8f3] px-2.5 py-2.5 transition-colors hover:border-[#bfe0ad] hover:bg-[#f3f9ee] sm:flex-col sm:gap-3 sm:px-3 sm:py-5 sm:text-center"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#0a5c1f] shadow-[0_6px_16px_-10px_rgba(1,52,28,0.6)] sm:size-12">
                      <I className="size-5 sm:size-6" />
                    </span>
                    <span className={`${heroFont} text-[0.8rem] leading-snug font-semibold text-[#141414] sm:text-[0.84rem]`}>{label}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-9 flex justify-center">
              <JumpLink href="#quote" className={cta}>
                {page.items.cta} <span aria-hidden="true">→</span>
              </JumpLink>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section aria-labelledby="lp-steps" className="bg-[#faf8f3] py-10 sm:py-16 lg:py-20">
          <div className={frame}>
            <div className="mx-auto max-w-[40rem] text-center">
              <h2 id="lp-steps" className={`${h2} text-[#141414]`}>{page.steps.title}</h2>
              <p className={lede}>{page.steps.intro}</p>
            </div>
            <ol className="relative mt-6 grid gap-2.5 sm:mt-10 md:grid-cols-3 md:gap-6">
              <span aria-hidden="true" className="absolute top-7 right-[16%] left-[16%] hidden border-t-2 border-dashed border-[#bfe0ad] md:block" />
              {page.steps.list.map((st, i) => (
                <li key={st.title} className="relative flex gap-4 rounded-2xl border border-[#ebe8e0] bg-white p-4 md:flex-col md:items-center md:border-0 md:bg-transparent md:p-0 md:text-center">
                  <span className={`${heroFont} relative grid size-11 shrink-0 place-items-center rounded-full bg-[#01341c] text-[1.15rem] md:size-14 md:text-[1.35rem] font-extrabold text-white md:ring-8 md:ring-[#faf8f3]`}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.2rem] font-extrabold text-[#141414] md:mt-2">{st.title}</h3>
                    <p className="mt-1.5 text-[0.96rem] leading-[1.6] text-[#4a4a4a] md:mx-auto md:max-w-[19rem]">{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex justify-center">
              <JumpLink href="#quote" className={cta}>
                {page.steps.cta} <span aria-hidden="true">→</span>
              </JumpLink>
            </div>
          </div>
        </section>

        {/* Why SKV */}
        <section aria-labelledby="lp-why" className="bg-white py-10 sm:py-16 lg:py-20">
          <div className={`${frame} grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14`}>
            <div className="relative">
              <Image
                src={page.reasons.image}
                alt={page.reasons.imageAlt}
                unoptimized={page.reasons.uploaded && cmsImagesUnoptimized}
                quality={85}
                sizes="(min-width: 1024px) 32rem, 100vw"
                className="aspect-[16/9] w-full rounded-[1.5rem] sm:aspect-[4/3] object-cover shadow-[0_30px_60px_-40px_rgba(1,52,28,0.7)] lg:aspect-[4/4.4]"
              />
              <div className="absolute -bottom-5 left-5 rounded-2xl bg-[#01341c] px-5 py-4 text-white shadow-[0_18px_36px_-18px_rgba(1,52,28,0.9)] sm:left-8">
                <p className={`${heroFont} text-[1.8rem] leading-none font-extrabold`}>
                  {stats.find((x) => /warehouse/i.test(x.label))?.value ?? 15}+
                </p>
                <p className="mt-1 text-[0.8rem] font-medium text-white/90">Warehouses in our network</p>
              </div>
            </div>
            <div>
              <h2 id="lp-why" className={`${h2} text-[#141414]`}>{page.reasons.title}</h2>
              <p className={lede}>{page.reasons.intro}</p>
              {/* Two columns of small cards even on phones, so the six reasons read as a tidy grid rather than a long list. */}
              <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-4">
                {page.reasons.list.map(({ icon, title, body }) => {
                  const I = icons[icon];
                  return (
                    <li
                      key={title}
                      className="relative overflow-hidden rounded-2xl bg-white p-3.5 shadow-[0_0_0_1px_#e6eee1,0_20px_36px_-30px_rgba(1,52,28,0.6)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
                    >
                      <span aria-hidden="true" className="absolute top-0 right-0 size-16 rounded-bl-[2.5rem] bg-[#f0f8eb]" />
                      <span className="relative grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#4cb83a,#0a5c1f)] text-white shadow-[0_10px_18px_-10px_rgba(1,52,28,0.9)] sm:size-12">
                        <I className="size-5 sm:size-6" />
                      </span>
                      <h3 className="relative mt-3 font-display text-[0.95rem] leading-snug font-bold text-[#141414] sm:text-[1.05rem]">{title}</h3>
                      <p className="relative mt-1 text-[0.8rem] leading-[1.5] text-[#4a4a4a] sm:text-[0.92rem]">{body}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section aria-labelledby="lp-who" className="bg-[#faf8f3] py-10 sm:py-16 lg:py-20">
          <div className={frame}>
            <div className="mx-auto max-w-[40rem] text-center">
              <h2 id="lp-who" className={`${h2} text-[#141414]`}>{page.audiences.title}</h2>
              <p className={lede}>{page.audiences.intro}</p>
            </div>
            {/* Phones: cards swipe sideways with the next one peeking, icon beside the words; stacked on wider screens; a faded icon and a green bar add depth. */}
            <ul className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:-mx-8 sm:mt-10 sm:gap-5 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
              {page.audiences.list.map(({ icon, title, body }, i) => {
                const I = icons[icon];
                return (
                  <li
                    key={title}
                    className="group relative flex w-[82%] shrink-0 snap-center gap-4 overflow-hidden rounded-[1.35rem] bg-white p-4 pl-5 md:w-auto shadow-[0_0_0_1px_#e8efe3,0_26px_44px_-32px_rgba(1,52,28,0.55)] transition-transform duration-300 hover:-translate-y-1 sm:p-6 md:block md:p-7"
                  >
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-[linear-gradient(180deg,#7cc35d,#0a5c1f)] md:inset-x-0 md:top-0 md:bottom-auto md:h-1.5 md:w-auto" />
                    <I aria-hidden="true" className="pointer-events-none absolute -right-5 -bottom-6 size-28 text-[#eef6e9] sm:size-36" strokeWidth={1.4} />
                    <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#4cb83a,#0a5c1f)] text-white shadow-[0_12px_22px_-12px_rgba(1,52,28,0.9)] md:size-14">
                      <I className="size-6 md:size-7" />
                    </span>
                    <div className="relative min-w-0">
                      <p className={`${heroFont} text-[0.7rem] font-bold tracking-[0.14em] text-[#3d9f25] md:mt-5`}>{String(i + 1).padStart(2, "0")}</p>
                      <h3 className="mt-0.5 font-display text-[1.12rem] leading-snug font-extrabold text-[#141414] sm:text-[1.25rem]">{title}</h3>
                      <p className="mt-1.5 text-[0.92rem] leading-[1.55] text-[#4a4a4a] sm:text-[0.97rem]">{body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Cities the ads target (only on pages that list them) */}
        {page.cities && (
          <section aria-labelledby="lp-cities" className="relative overflow-hidden bg-[#01341c] py-14 text-white sm:py-18 lg:py-22">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-32 size-[30rem] rounded-full bg-[#0a5c1f]/60 blur-3xl" />
            <div className={`${frame} relative`}>
              <div className="mx-auto max-w-[40rem] text-center">
                <h2 id="lp-cities" className={h2}>{page.cities.title}</h2>
                <p className="mt-3 text-[1rem] leading-[1.65] text-white/80 sm:text-[1.06rem]">{page.cities.intro}</p>
              </div>
              <ul className="mt-9 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                {page.cities.list.map((c, i) => (
                  <li
                    key={c.name}
                    className={`flex items-start gap-2.5 rounded-2xl px-3 py-3 sm:px-4 sm:py-4 ${
                      i === 0 ? "col-span-2 bg-white text-[#141414] sm:col-span-4" : "bg-white/8 ring-1 ring-white/15"
                    }`}
                  >
                    <PinIcon className={`mt-0.5 size-5 shrink-0 ${i === 0 ? "text-[#2f8a1b]" : "text-[#9fdc84]"}`} strokeWidth={1.8} />
                    <span>
                      <span className={`${heroFont} block text-[0.98rem] leading-tight font-bold`}>{c.name}</span>
                      <span className={`mt-1 block text-[0.8rem] leading-snug ${i === 0 ? "text-[#4a4a4a]" : "text-white/70"}`}>{c.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex justify-center">
                <JumpLink href="#quote" className={cta}>
                  {page.cities.cta} <span aria-hidden="true">→</span>
                </JumpLink>
              </div>
            </div>
          </section>
        )}

        {/* Questions */}
        <section aria-labelledby="lp-faq" className="bg-white py-10 sm:py-16 lg:py-20">
          <div className={`${frame} max-w-[50rem]`}>
            <h2 id="lp-faq" className={`${h2} text-center text-[#141414]`}>{page.faq.title}</h2>
            <div className="mt-8 divide-y divide-[#ebe8e0] rounded-2xl border border-[#ebe8e0]">
              {page.faq.list.map((f, i) => (
                <details key={f.q} className="group px-5 sm:px-6" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-[1.05rem] font-bold text-[#141414] sm:text-[1.1rem]">{f.q}</h3>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e5f3d7] text-[#0a5c1f] transition-transform group-open:rotate-180">
                      <ChevronIcon className="size-4" strokeWidth={2} />
                    </span>
                  </summary>
                  <p className="-mt-1 pb-5 text-[0.97rem] leading-[1.65] text-[#4a4a4a]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call to action */}
        <section aria-labelledby="lp-close" className="relative overflow-hidden bg-[#01341c] text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[#0a5c1f]/70 blur-3xl" />
          <div className={`${frame} relative py-12 text-center lg:py-20`}>
            <h2 id="lp-close" className={`${h2} mx-auto max-w-[34rem]`}>{page.closing.title}</h2>
            <p className="mx-auto mt-3 max-w-[32rem] text-[1.05rem] leading-[1.6] text-white/80">{page.closing.body}</p>
            {/* Same pill buttons as the hero, in one row: quote and call (WhatsApp is on the floating buttons). */}
            <div className={`${heroFont} mx-auto mt-7 grid max-w-[24rem] grid-cols-2 gap-2.5 sm:flex sm:max-w-none sm:justify-center sm:gap-3`}>
              <JumpLink
                href="#quote"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#ffb81c] px-3 text-[0.88rem] font-extrabold whitespace-nowrap text-[#10231a] shadow-[0_14px_26px_-14px_rgba(0,0,0,0.7)] transition-colors hover:bg-[#ffa800] sm:px-6 sm:text-[0.92rem]"
              >
                <span className="sm:hidden">Free Quote</span>
                <span className="max-sm:hidden">{page.closing.cta}</span>
              </JumpLink>
              <a
                href={s.phoneHref}
                className="flex h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-white/80 px-3 text-[0.82rem] font-semibold whitespace-nowrap transition-colors hover:bg-white hover:text-[#01341c] sm:px-6 sm:text-[0.92rem]"
              >
                <PhoneIcon className="size-4 shrink-0" strokeWidth={2} />
                <span className="sm:hidden">Call</span>
                <span className="max-sm:hidden">{s.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#012616] text-white/70">
        <div className={`${frame} flex flex-col gap-4 pt-8 pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-[0.83rem] leading-[1.6] sm:flex-row sm:items-end sm:justify-between lg:pb-8`}>
          <div>
            <p className={`${heroFont} font-bold text-white`}>{s.legalName}</p>
            {head && <p className="mt-1 max-w-[30rem]">{head.lines.join(" ")}</p>}
          </div>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="/privacy-policy" className="underline-offset-4 hover:text-white hover:underline">Privacy policy</a>
            <a href="/terms-of-use" className="underline-offset-4 hover:text-white hover:underline">Terms of use</a>
          </p>
        </div>
      </footer>

      <QuoteDialog title={page.form.title}>
        <p className="mt-2 mb-5 text-[0.95rem] leading-[1.55] text-[#4a4a4a]">{page.form.intro}</p>
        <LeadForm defaultService={page.service} submitLabel={page.form.submit} compact />
        <p className="mt-4 flex items-start gap-2 text-[0.85rem] leading-[1.5] text-[#4a4a4a]">
          <ShieldIcon className="mt-0.5 size-4 shrink-0 text-[#0a5c1f]" strokeWidth={1.8} />
          {page.form.note}
        </p>
      </QuoteDialog>

      <LandingContactBar phoneHref={s.phoneHref} phoneDisplay={s.phoneDisplay} whatsappHref={wa} />
    </>
  );
}
