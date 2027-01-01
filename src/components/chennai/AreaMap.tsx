import { PinIcon } from "@/components/ui/Icons";
import { KeepHyphenated } from "@/components/ui/KeepHyphenated";
import { Reveal } from "@/components/ui/Reveal";
import { container, primaryBtn, Arrow } from "@/components/ui/Section";
import type { AreaScene } from "@/lib/location-designs";
import type { PageFeature } from "@/lib/pillar";
import { JumpLink } from "@/components/ui/JumpLink";

const display = "font-display";

/**
 * A location page's signature section: the page's localities pinned on a
 * drawing of the area (its main roads, water and districts) beside a numbered
 * list of the same places. Not to scale, and said so under the drawing.
 */
export function AreaMap({
  f,
  scene,
  cta,
  dark = false,
  mapRight = false,
}: {
  f: PageFeature;
  scene: AreaScene;
  cta: string;
  dark?: boolean;
  mapRight?: boolean;
}) {
  const id = "area-map-heading";
  const ink = dark ? "#e8f3e1" : "#01341c";
  const land = dark ? "#0b4d2b" : "#f3f1ea";
  return (
    <section
      aria-labelledby={id}
      className={`relative isolate overflow-hidden py-16 sm:py-20 lg:py-24 ${dark ? "bg-[#01341c] text-white" : "bg-[#f8f7f2]"}`}
    >
      {dark && <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 -z-10 size-[34rem] rounded-full bg-[#3d9f25]/20 blur-3xl" />}
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div className={mapRight ? "" : "lg:order-2"}>
          <p className={`${display} text-[0.75rem] font-bold tracking-[0.12em] uppercase ${dark ? "text-[#a6dd86]" : "text-[#2f8a1b]"}`}>
            Where we collect
          </p>
          <h2
            id={id}
            className={`${display} mt-3 text-[clamp(1.85rem,1.2rem+2.2vw,2.8rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance ${dark ? "text-white" : "text-[#141414]"}`}
          >
            <KeepHyphenated text={f.title} />
          </h2>
          {f.intro && <p className={`mt-5 text-[1.05rem] leading-[1.68] ${dark ? "text-white/75" : "text-[#474747]"}`}>{f.intro}</p>}
          <ol className="mt-8 grid gap-3 sm:grid-cols-2">
            {f.points.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={i * 80}
                className={`flex gap-3.5 rounded-[1rem] p-4 ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-white ring-1 ring-[#e6e4dc]"}`}
              >
                <span
                  aria-hidden="true"
                  className={`${display} grid size-8 shrink-0 place-items-center rounded-full bg-[#3d9f25] text-[0.85rem] font-bold text-white`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className={`${display} block text-[0.98rem] leading-snug font-bold ${dark ? "text-white" : "text-[#141414]"}`}>{p.title}</span>
                  {p.body && <span className={`mt-1 block text-[0.88rem] leading-[1.55] ${dark ? "text-white/70" : "text-[#5a5a5a]"}`}>{p.body}</span>}
                </span>
              </Reveal>
            ))}
          </ol>
          {f.body && <p className={`mt-6 text-[0.95rem] leading-[1.6] max-md:text-center ${dark ? "text-white/70" : "text-[#474747]"}`}>{f.body}</p>}
          <div className="mt-7 max-md:text-center">
            <JumpLink href="#quote" className={`group ${primaryBtn}`}>
              {cta} <Arrow />
            </JumpLink>
          </div>
        </div>

        <figure className={mapRight ? "lg:order-2" : ""}>
          <div
            className={`overflow-hidden rounded-[1.5rem] ring-1 shadow-[0_40px_80px_-50px_rgba(1,52,28,0.7)] ${dark ? "ring-white/10" : "ring-[#e6e4dc]"}`}
            style={{ background: land }}
          >
            <svg viewBox="0 0 600 440" role="img" aria-label={`Drawing of the area: ${f.points.map((p) => p.title).join("; ")}`} className="block h-auto w-full">
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M30 0H0V30" fill="none" stroke={ink} strokeOpacity={dark ? 0.07 : 0.06} />
                </pattern>
              </defs>
              <rect width="600" height="440" fill="url(#grid)" />
              {scene.water?.map((w) => (
                <g key={w.label}>
                  <path d={w.d} fill={dark ? "#1f6f8a" : "#cfe6f2"} fillOpacity={dark ? 0.55 : 1} />
                  <text x={w.at.x} y={w.at.y} fontSize="13" fontStyle="italic" fill={dark ? "#bfe3f0" : "#2a6c8a"}>
                    {w.label}
                  </text>
                </g>
              ))}
              {scene.blocks?.map((b, i) => (
                <g key={i}>
                  <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="10" fill={dark ? "#ffffff" : "#dcebd2"} fillOpacity={dark ? 0.08 : 0.9} />
                </g>
              ))}
              {scene.rail && (
                <g>
                  <path d={scene.rail.d} stroke={ink} strokeOpacity="0.5" strokeWidth="3" fill="none" />
                  <path d={scene.rail.d} stroke={ink} strokeOpacity="0.5" strokeWidth="9" strokeDasharray="1.5 9" fill="none" />
                  <text x={scene.rail.at.x} y={scene.rail.at.y} fontSize="12" fill={ink} fillOpacity="0.65">
                    {scene.rail.label}
                  </text>
                </g>
              )}
              {scene.roads.map((r) => (
                <g key={r.label}>
                  <path d={r.d} stroke={dark ? "#ffffff" : "#ffffff"} strokeOpacity={dark ? 0.85 : 1} strokeWidth={r.major ? 16 : 10} fill="none" strokeLinecap="round" />
                  <path d={r.d} stroke={r.major ? "#f4c542" : ink} strokeOpacity={r.major ? 1 : 0.18} strokeWidth={r.major ? 4 : 2} fill="none" strokeLinecap="round" />
                  <text
                    x={r.at.x}
                    y={r.at.y}
                    fontSize={r.major ? 13.5 : 12}
                    fontWeight={r.major ? 700 : 500}
                    fill={ink}
                    fillOpacity={r.major ? 0.9 : 0.6}
                    transform={r.angle ? `rotate(${r.angle} ${r.at.x} ${r.at.y})` : undefined}
                  >
                    {r.label}
                  </text>
                </g>
              ))}
              {/* District names sit above the roads so a road never hides one. */}
              {scene.blocks?.map((b, i) =>
                b.label ? (
                  <text
                    key={i}
                    x={b.x + 8}
                    y={b.y + 18}
                    fontSize="11.5"
                    fontWeight="700"
                    fill={ink}
                    fillOpacity="0.6"
                    stroke={land}
                    strokeWidth="3"
                    paintOrder="stroke"
                    style={{ letterSpacing: "0.06em", textTransform: "uppercase" }}
                  >
                    {b.label}
                  </text>
                ) : null,
              )}
              {/* SKV's route in, from the branch side of the map. */}
              <path d={scene.from.route} stroke="#3d9f25" strokeWidth="3.5" strokeDasharray="8 8" fill="none" strokeLinecap="round" />
              <g transform={`translate(${scene.from.at.x} ${scene.from.at.y})`}>
                <circle r="9" fill="#3d9f25" stroke="#fff" strokeWidth="3" />
              </g>
              {scene.pins.map((p, i) => (
                <g key={i} transform={`translate(${p.x} ${p.y})`}>
                  <circle r="20" fill="#3d9f25" fillOpacity="0.18" />
                  <path d="M0 6 C -12 -6 -13 -10 -13 -15 A13 13 0 1 1 13 -15 C 13 -10 12 -6 0 6 Z" fill="#01341c" stroke="#fff" strokeWidth="2.5" />
                  <text y="-10.5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                    {i + 1}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <figcaption className={`mt-3 flex items-center gap-2 text-[0.8rem] ${dark ? "text-white/60" : "text-[#6b6b6b]"}`}>
            <PinIcon aria-hidden="true" className="size-4 text-[#3d9f25]" strokeWidth={1.8} />
            <span>
              <span className="mr-1 inline-block h-0.5 w-5 bg-[#3d9f25] align-middle" aria-hidden="true" /> {scene.from.label}. Drawing, not to scale.
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
