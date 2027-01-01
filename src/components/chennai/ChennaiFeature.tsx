import type { ComponentType, SVGProps } from "react";
import {
  BatteryIcon,
  BuildingIcon,
  CalendarCheckIcon,
  CheckCircleIcon,
  ChipIcon,
  ClipboardCheckIcon,
  DesktopIcon,
  DocumentIcon,
  DriveEraseIcon,
  LaptopIcon,
  LayersIcon,
  LockIcon,
  MagnetIcon,
  MobileIcon,
  PinIcon,
  PlugIcon,
  PrinterIcon,
  RecycleIcon,
  SearchCheckIcon,
  ServerIcon,
  ShieldIcon,
  ShredIcon,
  ToolsIcon,
  TruckIcon,
  TvIcon,
  UsersIcon,
  WarehouseIcon,
  WasherIcon,
} from "@/components/ui/Icons";
import { KeepHyphenated } from "@/components/ui/KeepHyphenated";
import { Reveal } from "@/components/ui/Reveal";
import { container } from "@/components/ui/Section";
import type { PageFeature } from "@/lib/pillar";

/**
 * A section written for one service page only (CMS: "Page section"). Four
 * layouts, so pages built from the same parts still look and read differently:
 * - factors: deep-green band with numbered glass cards
 * - comparison: two panels side by side (light and deep green) joined by a badge
 * - checklist: intro and a count card on the left, icon cards on the right
 * - explainer: intro and a green note on the left, an icon timeline on the right
 * Each point can carry an icon (see featureIcons); without one it shows its number.
 * Phones keep these short: cards and panels become a sideways swipe row
 * (.swipe-row, advanced by SwipeAutoplay on the page), lists lose their boxes.
 */

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** Icons a point can use, by the key stored with the point. */
export const featureIcons: Record<string, Icon> = {
  battery: BatteryIcon,
  building: BuildingIcon,
  calendar: CalendarCheckIcon,
  chip: ChipIcon,
  clipboard: ClipboardCheckIcon,
  desktop: DesktopIcon,
  document: DocumentIcon,
  erase: DriveEraseIcon,
  laptop: LaptopIcon,
  layers: LayersIcon,
  lock: LockIcon,
  magnet: MagnetIcon,
  mobile: MobileIcon,
  pin: PinIcon,
  plug: PlugIcon,
  printer: PrinterIcon,
  recycle: RecycleIcon,
  search: SearchCheckIcon,
  server: ServerIcon,
  shield: ShieldIcon,
  shred: ShredIcon,
  tools: ToolsIcon,
  truck: TruckIcon,
  tv: TvIcon,
  users: UsersIcon,
  warehouse: WarehouseIcon,
  washer: WasherIcon,
};

const display = "font-display";
const sectionY = "py-12 sm:py-16";
const h2 = `${display} text-[clamp(1.75rem,1.15rem+2.1vw,2.75rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance`;
const intro = "mt-4 max-w-[40rem] text-[clamp(1rem,0.94rem+0.25vw,1.12rem)] leading-[1.7]";

const num = (i: number) => String(i + 1).padStart(2, "0");

const paragraphs = (t: string) =>
  t
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

/** A point's icon, or its number when it has none. */
function PointMark({ icon, index, className }: { icon: string | null; index: number; className: string }) {
  const I = icon ? featureIcons[icon] : undefined;
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center ${className}`}>
      {I ? <I className="size-[52%]" strokeWidth={1.7} /> : <span className={`${display} text-[0.95rem] font-extrabold`}>{index + 1}</span>}
    </span>
  );
}

/** Soft green light and a dotted grid behind a section (decoration only). */
function Backdrop({ dark }: { dark?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`absolute -top-40 -right-32 size-[34rem] rounded-full blur-3xl ${dark ? "bg-[#3d9f25]/25" : "bg-[#dcefd2]/70"}`}
      />
      <div className={`absolute -bottom-48 -left-40 size-[30rem] rounded-full blur-3xl ${dark ? "bg-[#0f6b34]/40" : "bg-[#eef6e8]"}`} />
      <div
        className={`absolute inset-0 [background-size:22px_22px] [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)] ${
          dark
            ? "[background-image:radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)]"
            : "[background-image:radial-gradient(rgba(1,52,28,0.07)_1px,transparent_1px)]"
        }`}
      />
    </div>
  );
}

/** A panel's text: plain lines are paragraphs, lines starting with "- " become bullets. */
function PanelText({ text, dark }: { text: string; dark?: boolean }) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const bullets = lines.filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
  const prose = lines.filter((l) => !l.startsWith("- "));
  return (
    <>
      {prose.map((p) => (
        <p key={p} className={`mt-3 text-[0.98rem] leading-[1.7] ${dark ? "text-white/80" : "text-[#474747]"}`}>
          {p}
        </p>
      ))}
      {bullets.length > 0 && (
        <ul className="mt-5 space-y-2.5">
          {bullets.map((b) => (
            <li key={b} className={`flex items-start gap-2.5 text-[0.95rem] leading-snug ${dark ? "text-white" : "text-[#2b2b2b]"}`}>
              <CheckCircleIcon aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${dark ? "text-[#a6dd86]" : "text-[#3d9f25]"}`} strokeWidth={2} />
              {b}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Factors({ f, id }: { f: PageFeature; id: string }) {
  return (
    <section aria-labelledby={id} className={`relative isolate overflow-hidden bg-[#01341c] text-white ${sectionY}`}>
      <Backdrop dark />
      <div className={`${container} relative`}>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-12">
          <h2 id={id} className={`${h2} text-white`}>
            <KeepHyphenated text={f.title} />
          </h2>
          {f.intro && <p className={`${intro} text-white/75 lg:mt-0 lg:pb-1`}>{f.intro}</p>}
        </div>
        <ol className="swipe-row mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {f.points.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={(i % 3) * 80}
              className="group relative overflow-hidden rounded-[1.25rem] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition duration-300 hover:border-[#3d9f25]/70 hover:bg-white/[0.09] max-md:p-5 sm:p-7 md:hover:-translate-y-1 sm:[&:last-child:nth-child(odd)]:col-span-2 lg:[&:last-child:nth-child(odd)]:col-span-1"
            >
              <div className="flex items-start justify-between gap-4">
                <PointMark
                  icon={p.icon}
                  index={i}
                  className="size-12 rounded-[0.9rem] bg-[#3d9f25] text-white shadow-[0_12px_28px_-10px_rgba(61,159,37,0.8)]"
                />
                <span
                  aria-hidden="true"
                  className={`${display} text-[3.1rem] leading-[0.85] font-extrabold text-transparent [-webkit-text-stroke:1.5px_rgba(166,221,134,0.45)] transition-colors group-hover:[-webkit-text-stroke-color:#a6dd86]`}
                >
                  {num(i)}
                </span>
              </div>
              <h3 className={`${display} mt-5 text-[1.12rem] font-bold tracking-[-0.01em] text-white sm:mt-6`}>{p.title}</h3>
              {p.body && <p className="mt-2.5 text-[0.95rem] leading-[1.65] text-white/72">{p.body}</p>}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#3d9f25] to-[#a6dd86] transition-transform duration-500 group-hover:scale-x-100"
              />
            </Reveal>
          ))}
        </ol>
        {f.body && (
          <p className="mt-8 flex max-w-[48rem] items-start gap-3 sm:mt-10 rounded-[1rem] border border-white/10 bg-white/[0.05] p-4 text-[0.95rem] leading-[1.65] text-white/80 sm:p-5">
            <CheckCircleIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#a6dd86]" strokeWidth={2} />
            {f.body}
          </p>
        )}
      </div>
    </section>
  );
}

/** The round badge between the two comparison panels. */
function CompareBadge({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`z-10 grid size-14 place-items-center rounded-full bg-white text-[#3d9f25] shadow-[0_14px_30px_-12px_rgba(1,52,28,0.5)] ring-[6px] ring-[#f1f7ec] ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5" />
      </svg>
    </span>
  );
}

function Comparison({ f, id }: { f: PageFeature; id: string }) {
  const panels = f.points.slice(0, 2);
  return (
    <section aria-labelledby={id} className={`relative isolate overflow-hidden bg-gradient-to-b from-[#f4f9f0] to-white ${sectionY}`}>
      <Backdrop />
      <div className={`${container} relative`}>
        <div className="mx-auto max-w-[46rem] text-center">
          <h2 id={id} className={`${h2} text-[#141414]`}>
            <KeepHyphenated text={f.title} />
          </h2>
          {f.intro && <p className={`${intro} mx-auto text-[#474747]`}>{f.intro}</p>}
        </div>
        <div className="swipe-row relative mx-auto mt-8 grid max-w-[66rem] gap-5 [--swipe-card:86%] sm:mt-12 md:grid-cols-2 md:gap-8">
          {panels.map((p, i) => {
            const dark = i === 1;
            const I = p.icon ? featureIcons[p.icon] : undefined;
            return (
                <Reveal
                  key={p.title}
                  delay={i * 100}
                  className={`relative overflow-hidden rounded-[1.4rem] p-6 sm:p-9 ${
                    dark
                      ? "bg-gradient-to-br from-[#0b4d2b] to-[#01341c] text-white shadow-[0_40px_70px_-40px_rgba(1,52,28,0.8)]"
                      : "bg-white text-[#141414] shadow-[0_30px_60px_-40px_rgba(1,52,28,0.45)] ring-1 ring-[#e3e8dd]"
                  }`}
                >
                  {/* A large faint copy of the panel's icon in the corner. */}
                  {I && (
                    <I
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-8 -bottom-8 size-32 sm:size-44 ${dark ? "text-white/[0.06]" : "text-[#3d9f25]/[0.08]"}`}
                      strokeWidth={1.2}
                    />
                  )}
                  {dark && <div aria-hidden="true" className="absolute -top-24 -right-20 size-64 rounded-full bg-[#3d9f25]/25 blur-3xl" />}
                  {!dark && <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#3d9f25] to-[#a6dd86]" />}
                  <div className="relative">
                    <PointMark
                      icon={p.icon}
                      index={i}
                      className={`size-12 rounded-[1rem] sm:size-14 ${dark ? "bg-[#3d9f25] text-white" : "bg-[#eaf5e4] text-[#2f8a1b]"}`}
                    />
                    <h3 className={`${display} mt-4 text-[1.25rem] font-extrabold tracking-[-0.01em] sm:mt-5 sm:text-[1.35rem]`}>{p.title}</h3>
                    <PanelText text={p.body} dark={dark} />
                  </div>
                </Reveal>
            );
          })}
          {panels.length === 2 && (
            <CompareBadge className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:grid" />
          )}
        </div>
        {f.body && <p className="mx-auto mt-8 max-w-[46rem] text-center sm:mt-10 text-[0.95rem] leading-[1.65] text-[#5e5e5e]">{f.body}</p>}
      </div>
    </section>
  );
}

/** A ring with the number of checks in the middle (decoration plus the count). */
function CountCard({ count }: { count: number }) {
  return (
    <div className="mt-8 hidden items-center gap-4 rounded-[1.1rem] sm:inline-flex bg-white py-3.5 pr-6 pl-3.5 shadow-[0_24px_50px_-30px_rgba(1,52,28,0.5)] ring-1 ring-[#e6e4dc]">
      <span className="relative grid size-16 place-items-center">
        <svg aria-hidden="true" viewBox="0 0 64 64" className="absolute inset-0 size-full -rotate-90">
          <circle cx="32" cy="32" r="27" fill="none" stroke="#e3efdc" strokeWidth="6" />
          <circle cx="32" cy="32" r="27" fill="none" stroke="#3d9f25" strokeWidth="6" strokeLinecap="round" strokeDasharray="128 170" />
        </svg>
        <span className={`${display} relative text-[1.45rem] font-extrabold text-[#141414]`}>{count}</span>
      </span>
      <span>
        <span className={`${display} block text-[1rem] font-bold text-[#141414]`}>quick checks</span>
        <span aria-hidden="true" className="mt-1.5 flex gap-1">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className="h-1.5 w-5 rounded-full bg-[#3d9f25]" style={{ opacity: 1 - i * (0.6 / count) }} />
          ))}
        </span>
      </span>
    </div>
  );
}

function Checklist({ f, id }: { f: PageFeature; id: string }) {
  return (
    <section aria-labelledby={id} className={`relative isolate overflow-hidden border-y border-[#ebe8e0] bg-[#f8f7f2] ${sectionY}`}>
      <Backdrop />
      <div className={`${container} relative grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={id} className={`${h2} text-[#141414]`}>
            <KeepHyphenated text={f.title} />
          </h2>
          {f.intro && <p className={`${intro} text-[#474747]`}>{f.intro}</p>}
          {f.body && <p className="mt-4 text-[0.95rem] leading-[1.65] text-[#5e5e5e]">{f.body}</p>}
          <CountCard count={f.points.length} />
        </div>
        {/* Phones: the checks slide sideways as cards instead of stacking. */}
        <ol className="swipe-row md:space-y-3.5">
          {f.points.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={(i % 5) * 70}
              className="group relative flex flex-col gap-4 rounded-[1.1rem] bg-white p-5 shadow-[0_18px_40px_-34px_rgba(1,52,28,0.55)] ring-1 ring-[#e6e4dc] transition duration-300 md:flex-row md:gap-5 md:p-6 md:hover:-translate-y-0.5 md:hover:ring-[#3d9f25]/50"
            >
              <span className="flex items-center justify-between md:contents">
                <PointMark
                  icon={p.icon}
                  index={i}
                  className="size-11 rounded-[0.85rem] bg-[#eaf5e4] text-[#2f8a1b] transition-colors duration-300 group-hover:bg-[#3d9f25] group-hover:text-white md:size-12 md:rounded-[0.9rem]"
                />
                <span aria-hidden="true" className={`${display} text-[0.8rem] font-bold tracking-[0.12em] text-[#3d9f25] md:hidden`}>
                  {num(i)}
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className={`${display} hidden text-[0.75rem] font-bold tracking-[0.12em] text-[#3d9f25] md:block`}>{num(i)}</span>
                <span className={`${display} block text-[1.02rem] font-bold text-[#141414] md:mt-0.5 md:text-[1.05rem]`}>{p.title}</span>
                {p.body && (
                  <span className="mt-1.5 block text-[0.93rem] leading-[1.55] text-[#474747] md:text-[0.94rem] md:leading-[1.6]">{p.body}</span>
                )}
              </span>
              <CheckCircleIcon
                aria-hidden="true"
                className="mt-1 hidden size-6 shrink-0 text-[#cfe6c2] transition-colors duration-300 group-hover:text-[#3d9f25] md:block"
                strokeWidth={1.8}
              />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Explainer({ f, id }: { f: PageFeature; id: string }) {
  const [lead, ...rest] = paragraphs(f.body);
  return (
    <section aria-labelledby={id} className={`relative isolate overflow-hidden bg-white ${sectionY}`}>
      <Backdrop />
      <div className={`${container} relative grid gap-9 sm:gap-12 lg:grid-cols-2 lg:gap-16`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={id} className={`${h2} text-[#141414]`}>
            <KeepHyphenated text={f.title} />
          </h2>
          {f.intro && <p className={`${intro} text-[#474747]`}>{f.intro}</p>}
          {lead && (
            <div className="relative mt-6 overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-[#0b4d2b] to-[#01341c] p-5 text-white sm:mt-8 shadow-[0_30px_60px_-36px_rgba(1,52,28,0.8)] sm:p-7">
              <div aria-hidden="true" className="absolute -top-16 -right-16 size-48 rounded-full bg-[#3d9f25]/30 blur-2xl" />
              <RecycleIcon aria-hidden="true" className="pointer-events-none absolute -right-6 -bottom-6 size-32 text-white/[0.07]" strokeWidth={1.2} />
              <span aria-hidden="true" className="relative hidden size-11 place-items-center rounded-[0.8rem] bg-[#3d9f25] sm:grid">
                <RecycleIcon className="size-6" strokeWidth={1.8} />
              </span>
              <p className="relative text-[1rem] leading-[1.7] text-white/90 sm:mt-4">{lead}</p>
              {rest.map((p) => (
                <p key={p} className="relative mt-3 text-[0.96rem] leading-[1.7] text-white/75">
                  {p}
                </p>
              ))}
            </div>
          )}
        </div>
        {/* Tablets and up: a timeline. Phones: the steps slide sideways as cards. */}
        <ol className="swipe-row relative md:space-y-5">
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[1.55rem] w-0.5 rounded-full bg-gradient-to-b from-[#3d9f25] via-[#a6dd86] to-[#e3efdc] max-md:hidden"
          />
          {f.points.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 90}
              className="group relative rounded-[1.1rem] bg-[#f8f7f2] p-5 ring-1 ring-[#ebe8e0] md:rounded-none md:bg-transparent md:p-0 md:pl-[4.5rem] md:ring-0"
            >
              <span className="flex items-center justify-between md:contents">
                <PointMark
                  icon={p.icon}
                  index={i}
                  className="size-11 rounded-full bg-white text-[#2f8a1b] shadow-[0_10px_24px_-12px_rgba(1,52,28,0.5)] ring-2 ring-[#3d9f25] transition-colors duration-300 group-hover:bg-[#3d9f25] group-hover:text-white md:absolute md:top-3 md:left-0 md:size-[3.15rem]"
                />
                <span aria-hidden="true" className={`${display} text-[0.8rem] font-bold tracking-[0.12em] text-[#3d9f25] md:hidden`}>
                  {num(i)}
                </span>
              </span>
              <div className="mt-4 transition duration-300 md:mt-0 md:rounded-[1.1rem] md:bg-[#f8f7f2] md:p-6 md:ring-1 md:ring-[#ebe8e0] md:group-hover:bg-white md:group-hover:shadow-[0_24px_50px_-34px_rgba(1,52,28,0.55)]">
                <span className={`${display} hidden text-[0.75rem] font-bold tracking-[0.12em] text-[#3d9f25] md:block`}>{num(i)}</span>
                <h3 className={`${display} text-[1.05rem] font-bold text-[#141414] md:mt-0.5 md:text-[1.1rem]`}>{p.title}</h3>
                {p.body && <p className="mt-1.5 text-[0.95rem] leading-[1.6] text-[#474747]">{p.body}</p>}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ChennaiFeature({ feature, index }: { feature: PageFeature; index: number }) {
  const id = `feature-${index + 1}-heading`;
  switch (feature.layout) {
    case "comparison":
      return <Comparison f={feature} id={id} />;
    case "checklist":
      return <Checklist f={feature} id={id} />;
    case "explainer":
      return <Explainer f={feature} id={id} />;
    case "factors":
    default:
      return <Factors f={feature} id={id} />;
  }
}
