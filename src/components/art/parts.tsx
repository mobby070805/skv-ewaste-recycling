import type { CSSProperties, ReactNode } from "react";

/**
 * The drawn pieces every SKV illustration is built from, so the whole site
 * shares one hand: flat shapes, soft shading, brand greens, with every
 * e-waste part and the SKV name in green (the client's choice). Each piece's origin is its bottom-left
 * corner. Amber is never used here: it belongs to the main buttons only.
 */
export const C = {
  night: "#01341c",
  deep: "#0a4a25",
  forest: "#0a6a22",
  accent: "#3d9f25",
  leaf: "#8fd36f",
  mint: "#dcefd2",
  pale: "#eef6e8",
  white: "#ffffff",
  steel: "#cfd9d3",
  steelDark: "#94a69c",
  slate: "#5c7066",
  ink: "#10231a",
  copper: "#1f7a5a",
  copperLight: "#7fc7a4",
  gold: "#cfe6a8",
} as const;

export const sign = { fontFamily: "var(--font-hero)", fontWeight: 800 } as const;

/** Places a piece by its bottom-left corner. */
export const At = ({ x, y, s = 1, children }: { x: number; y: number; s?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
);

/** A CSS-animated group. `delay` and `dur` are seconds; negative delays start part-way through. */
export const Anim = ({ name, dur, delay, style, children }: { name: string; dur?: number; delay?: number; style?: CSSProperties; children: ReactNode }) => (
  <g
    className={`art-${name}`}
    style={{ ...(dur ? { animationDuration: `${dur}s` } : {}), ...(delay ? { animationDelay: `${delay}s` } : {}), ...style }}
  >
    {children}
  </g>
);

/** Pieces travelling along a belt, evenly spaced, for ever. They also rest evenly spaced when motion is off. */
export const Belt = ({ from, to, y, dur, children }: { from: number; to: number; y: number; dur: number; children: ReactNode[] }) => (
  <g transform={`translate(0 ${y})`}>
    {children.map((c, i) => {
      const at = i / children.length;
      return (
        <g
          key={i}
          className="art-ride"
          style={
            {
              "--from": `${from}px`,
              "--to": `${to}px`,
              transform: `translateX(${Math.round(from + (to - from) * at)}px)`,
              animationDuration: `${dur}s`,
              animationDelay: `${-(at * dur).toFixed(2)}s`,
            } as CSSProperties
          }
        >
          {c}
        </g>
      );
    })}
  </g>
);

/** The belt itself: w wide, its top at y = 0. */
export const BeltBed = ({ w, legs = 0 }: { w: number; legs?: number }) => (
  <g>
    {legs > 0 && (
      <>
        <rect x="14" y="6" width="5" height={legs} fill={C.slate} />
        <rect x={w - 19} y="6" width="5" height={legs} fill={C.slate} />
      </>
    )}
    <rect width={w} height="10" rx="5" fill={C.ink} />
    <path d={`M6 2.5 H${w - 6}`} stroke={C.leaf} strokeWidth="1.6" strokeDasharray="7 7" className="art-dash" />
  </g>
);

export const Laptop = ({ lit = false }: { lit?: boolean }) => (
  <g>
    <rect x="7" y="-38" width="50" height="33" rx="3" fill={C.steelDark} />
    <rect x="9.5" y="-35.5" width="45" height="28" rx="1.5" fill={lit ? C.forest : C.ink} />
    <path d="M9.5 -35.5 H33 L20 -7.5 H9.5 Z" fill="#fff" opacity="0.1" />
    <path d="M0 -5 H64 L61 -1.2 Q60.5 0 59 0 H5 Q3.5 0 3 -1.2 Z" fill={C.steel} />
    <rect x="26" y="-5" width="12" height="1.6" rx="0.8" fill={C.steelDark} />
  </g>
);

export const Monitor = () => (
  <g>
    <path d="M26 -12 H36 L38 -2 H24 Z" fill={C.steelDark} />
    <rect x="17" y="-3.5" width="28" height="3.5" rx="1.7" fill={C.slate} />
    <rect y="-52" width="62" height="41" rx="3.5" fill={C.steel} />
    <rect x="3" y="-49" width="56" height="32" rx="1.5" fill={C.ink} />
    <path d="M3 -49 H32 L17 -17 H3 Z" fill="#fff" opacity="0.1" />
    <circle cx="31" cy="-14" r="1.2" fill={C.accent} />
  </g>
);

export const Phone = () => (
  <g>
    <rect y="-34" width="18" height="34" rx="3.5" fill={C.slate} />
    <rect x="1.8" y="-31" width="14.4" height="26.5" rx="1.2" fill={C.ink} />
    <path d="M1.8 -31 H11 L5 -4.5 H1.8 Z" fill="#fff" opacity="0.12" />
  </g>
);

export const Drive = () => (
  <g>
    <rect y="-32" width="46" height="32" rx="3" fill={C.steel} />
    <circle cx="19" cy="-16" r="12" fill="#eef2f0" stroke={C.steelDark} strokeWidth="1" />
    <circle cx="19" cy="-16" r="3.6" fill={C.steelDark} />
    <path d="M39 -6 L24 -19" stroke={C.slate} strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="39" cy="-6" r="3" fill={C.slate} />
  </g>
);

export const Board = () => (
  <g>
    <rect y="-30" width="44" height="30" rx="2.5" fill={C.forest} />
    <path d="M4 -24 H14 V-8 M40 -6 H28 V-12 M36 -26 V-20 H30 M8 -4 H20" fill="none" stroke={C.leaf} strokeWidth="1.2" opacity="0.8" />
    <rect x="15" y="-22" width="14" height="12" rx="1.5" fill={C.ink} />
    <rect x="33" y="-16" width="7" height="6" rx="1" fill={C.ink} />
    <path d="M4 0 V-3.5 M8 0 V-3.5 M12 0 V-3.5 M16 0 V-3.5 M20 0 V-3.5" stroke={C.gold} strokeWidth="2" />
  </g>
);

export const ServerRack = ({ units = 6 }: { units?: number }) => {
  const h = units * 17 + 14;
  return (
    <g>
      <rect y={-h} width="74" height={h} rx="4" fill={C.ink} />
      <rect x="4" y={-h + 4} width="66" height={h - 10} rx="2" fill="#1c372a" />
      {Array.from({ length: units }, (_, i) => (
        <g key={i} transform={`translate(8 ${-h + 8 + i * 17})`}>
          <rect width="58" height="13" rx="2" fill={i % 3 === 1 ? C.slate : "#3b5347"} />
          <path d="M6 4.5 H28 M6 8.5 H28" stroke={C.steel} strokeWidth="1.2" opacity="0.5" />
          <circle cx="44" cy="6.5" r="1.9" fill={C.leaf} className="art-blink" style={{ animationDelay: `${-i * 0.47}s` }} />
          <circle cx="51" cy="6.5" r="1.9" fill={C.accent} className="art-blink" style={{ animationDelay: `${-i * 0.81}s` }} />
        </g>
      ))}
    </g>
  );
};

/** Recovered metal: a stepped bar. */
export const Ingot = ({ tone = "copper" }: { tone?: "copper" | "steel" }) => (
  <g>
    <path d="M5 -14 H31 L36 0 H0 Z" fill={tone === "copper" ? C.copper : C.steelDark} />
    <path d="M5 -14 H31 L29 -10 H7 Z" fill={tone === "copper" ? C.copperLight : C.steel} />
  </g>
);

/** Recovered plastic: a pressed bale. */
export const Bale = () => (
  <g>
    <rect y="-22" width="32" height="22" rx="2" fill={C.leaf} />
    <path d="M0 -15 H32 M0 -8 H32" stroke={C.accent} strokeWidth="1.4" opacity="0.6" />
    <path d="M9 -22 V0 M23 -22 V0" stroke={C.forest} strokeWidth="1.8" />
  </g>
);

export const Crate = ({ w = 92, h = 34, label = false }: { w?: number; h?: number; label?: boolean }) => (
  <g>
    <path d={`M0 ${-h} H${w} L${w - 6} 0 H6 Z`} fill={C.accent} />
    <rect x="-3" y={-h - 4} width={w + 6} height="7" rx="3.5" fill={C.forest} />
    {label && <Recycle x={w / 2} y={-h / 2 + 2} r={h * 0.27} color="#fff" />}
  </g>
);

/** Three chasing arrows, centred on (x, y). */
export const Recycle = ({ x, y, r, color = C.accent, spin = false }: { x: number; y: number; r: number; color?: string; spin?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
    <g className={spin ? "art-spin-slow" : undefined}>
      {/* Keeps the turning box centred on the mark. */}
      <circle r="22" fill="none" />
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a})`} fill="none" stroke={color} strokeWidth="5.4">
          <path d="M-12.6 -9.6 A15.8 15.8 0 0 1 9.6 -12.6" />
          <path d="M6.4 -21 L17.6 -6.6 L1.6 -7.6 Z" fill={color} stroke="none" />
        </g>
      ))}
    </g>
  </g>
);

export const Certificate = () => (
  <g>
    <rect y="-76" width="98" height="76" rx="5" fill="#fff" stroke={C.steel} strokeWidth="1.5" />
    <rect x="5" y="-71" width="88" height="66" rx="2.5" fill="none" stroke={C.mint} strokeWidth="2" />
    <text x="49" y="-55" textAnchor="middle" fontSize="8.6" fill={C.night} style={sign}>
      CERTIFICATE
    </text>
    <path d="M18 -45 H80 M18 -37 H80 M18 -29 H54 M18 -21 H48" stroke={C.steel} strokeWidth="2.4" strokeLinecap="round" />
    <g className="art-stamp">
      <circle cx="75" cy="-20" r="12" fill={C.accent} />
      <path d="M69.5 -20 L73.4 -16 L80.8 -24" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
);

const Wheel = ({ x }: { x: number }) => (
  <g transform={`translate(${x} -13)`}>
    <circle r="13" fill={C.ink} />
    {/* A spiral hub: turning, it draws the eye inwards. */}
    <g className="art-spin">
      <circle r="9" fill={C.white} />
      <path d="M0 0 C1.6 -2.4 4.4 -0.6 3.4 2 C2 5.4 -3.6 4.6 -4.6 0.6 C-5.8 -4.6 0.4 -8 5 -5.6" fill="none" stroke={C.forest} strokeWidth="2" strokeLinecap="round" />
    </g>
  </g>
);

/** SKV's collection truck, facing right: 172 wide, 88 tall. */
export const Truck = ({ open = false }: { open?: boolean }) => (
  <g>
    <ellipse cx="86" cy="0" rx="84" ry="3.4" fill={C.night} opacity="0.2" />
    <rect x="2" y="-22" width="160" height="8" rx="3" fill={C.slate} />
    <rect y="-88" width="114" height="70" rx="5" fill="#fff" />
    {/* Endless waves roll along the side of the box. */}
    <clipPath id="truck-side">
      <path d="M0 -44 H114 V-23 Q114 -18 109 -18 H5 Q0 -18 0 -23 Z" />
    </clipPath>
    <g clipPath="url(#truck-side)">
      {([[C.leaf, -39, 3.2], [C.accent, -34, 2.3], [C.forest, -28, 1.6]] as const).map(([fill, y, dur]) => (
        <path key={fill} className="art-wave" style={{ animationDuration: `${dur}s` }} d={`M-38 ${y} ${"q9.5 -6 19 0 t19 0 ".repeat(5)}V-16 H-38 Z`} fill={fill} />
      ))}
    </g>
    {open && <rect x="0" y="-84" width="10" height="62" rx="2" fill={C.deep} />}
    <Recycle x={25} y={-64} r={12} color={C.accent} spin />
    <text x="43" y="-63" fontSize="18" fill={C.forest} style={sign}>
      SKV
    </text>
    <text x="43" y="-52" fontSize="8.6" fill={C.forest} style={sign}>
      E-WASTE
    </text>
    <path d="M118 -64 H143 Q150 -64 153 -57 L162 -38 Q168 -36 168 -29 V-18 H118 Z" fill={C.forest} />
    <path d="M125 -57 H141 Q145 -57 147 -52.5 L153 -39 H125 Z" fill="#d9ece0" />
    <path d="M125 -57 H134 L127 -39 H125 Z" fill="#fff" opacity="0.6" />
    <rect x="161" y="-32" width="7" height="6" rx="2" fill="#f4f0d6" />
    <rect x="157" y="-20" width="15" height="5" rx="2.5" fill={C.ink} />
    <Wheel x={30} />
    <Wheel x={138} />
  </g>
);

/** Small name tag under or over a part of the scene. */
export const Tag = ({ x, y, w, children }: { x: number; y: number; w: number; children: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y="-10" width={w} height="20" rx="10" fill="#fff" stroke={C.mint} strokeWidth="1.5" />
    <text y="3.6" textAnchor="middle" fontSize="10" fill={C.night} style={{ ...sign, fontWeight: 700 }}>
      {children}
    </text>
  </g>
);
