import type { CSSProperties, ReactNode } from "react";
import { ArtFrame } from "./ArtFrame";
import { Anim, At, Bale, Belt, BeltBed, Board, C, Certificate, Crate, Drive, Ingot, Laptop, Monitor, Phone, Recycle, ServerRack, Tag, Truck, sign } from "./parts";

/**
 * One animated scene per step and service, all on a 360 x 220 stage with the
 * floor at y = 190. `label` describes the scene to screen readers; leave it
 * out where the text beside it already says the same.
 */
const F = 190;
const move = (dx: number, dy: number, delay = 0) => ({ "--dx": `${dx}px`, "--dy": `${dy}px`, animationDelay: `${delay}s` }) as CSSProperties;

type SceneProps = { label?: string; className?: string };

const Stage = ({ label, className = "", children, floor = true, box = "0 0 360 220" }: SceneProps & { children: ReactNode; floor?: boolean; box?: string }) => (
  <ArtFrame className={className}>
    <svg viewBox={box} className="block h-auto w-full" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      {floor && <path d={`M14 ${F} H346`} stroke={C.forest} strokeWidth="3" strokeLinecap="round" opacity="0.35" />}
      {children}
    </svg>
  </ArtFrame>
);

/* ---------- The four process steps ---------- */

export const CollectionScene = (p: SceneProps) => (
  <Stage {...p}>
    <path d="M30 190 V96 H92 V66 H150 V190 Z M262 190 V84 H322 V190 Z" fill={C.leaf} opacity="0.25" />
    <At x={150} y={F} s={1.08}><Truck open /></At>
    <g className="art-visit" style={move(56, -14)}>
      <At x={54} y={F - 34} s={0.8}><Monitor /></At>
      <At x={90} y={F - 34} s={0.7}><Laptop /></At>
      <At x={46} y={F}><Crate w={88} label /></At>
    </g>
  </Stage>
);

export const DismantlingScene = (p: SceneProps) => (
  <Stage {...p}>
    <rect x="52" y="168" width="256" height="9" rx="4" fill={C.slate} />
    <path d="M74 177 V190 M286 177 V190" stroke={C.slate} strokeWidth="7" />
    <path d="M180 60 V160" stroke={C.forest} strokeWidth="1.6" strokeDasharray="4 5" opacity="0.5" />
    <g className="art-visit" style={move(0, 40)}>
      <rect x="128" y="24" width="104" height="58" rx="5" fill={C.steelDark} />
      <rect x="133" y="29" width="94" height="48" rx="2.5" fill={C.ink} />
      <path d="M133 29 H176 L152 77 H133 Z" fill="#fff" opacity="0.1" />
    </g>
    <g className="art-visit" style={move(0, 22)}>
      <rect x="130" y="96" width="100" height="26" rx="3" fill={C.forest} />
      <path d="M138 103 H156 V114 M222 103 H206 V112 M138 116 H150" fill="none" stroke={C.leaf} strokeWidth="1.6" />
      <rect x="164" y="101" width="26" height="15" rx="2" fill={C.ink} />
    </g>
    <rect x="120" y="152" width="120" height="15" rx="4" fill={C.steel} />
    <rect x="164" y="152" width="32" height="4" rx="2" fill={C.steelDark} />
    <At x={62} y={168} s={0.75}><Drive /></At>
    <g transform="translate(276 118)">
      <g className="art-bob">
        <rect x="-7" y="-44" width="14" height="32" rx="6" fill={C.accent} />
        <path d="M0 -12 V22 M-3 22 H3" stroke={C.slate} strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="translate(0 40)"><g className="art-spin"><circle r="7" fill={C.steelDark} /><path d="M-4 0 H4 M0 -4 V4" stroke={C.ink} strokeWidth="1.8" /></g></g>
    </g>
  </Stage>
);

const SortBin = ({ x, color, name }: { x: number; color: string; name: string }) => (
  <g transform={`translate(${x} ${F})`}>
    <path d="M0 -44 H78 L72 0 H6 Z" fill={color} />
    <rect x="-3" y="-49" width="84" height="8" rx="4" fill={C.night} />
    <text x="39" y="-17" textAnchor="middle" fontSize="11.5" fill="#fff" style={sign}>{name}</text>
  </g>
);

export const SegregationScene = (p: SceneProps) => (
  <Stage {...p}>
    <Belt from={-44} to={360} y={62} dur={11}>
      {[<g key="a" transform="scale(.85)"><Board /></g>, <g key="b" transform="scale(.95)"><Ingot /></g>, <g key="c" transform="scale(.9)"><Bale /></g>, <g key="d" transform="scale(.75)"><Drive /></g>, <g key="e" transform="scale(.9)"><Ingot tone="steel" /></g>]}
    </Belt>
    <At x={-10} y={62}><BeltBed w={380} /></At>
    <g className="art-drop"><At x={50} y={132}><Board /></At></g>
    <Anim name="drop" delay={-2.3}><At x={162} y={134}><Ingot /></At></Anim>
    <Anim name="drop" delay={-4.6}><At x={270} y={134}><Bale /></At></Anim>
    <SortBin x={32} color={C.forest} name="Boards" />
    <SortBin x={141} color={C.copper} name="Metals" />
    <SortBin x={250} color={C.accent} name="Plastics" />
  </Stage>
);

export const RecoveryScene = (p: SceneProps) => (
  <Stage {...p}>
    <circle cx="180" cy="96" r="76" fill={C.leaf} opacity="0.22" />
    <Recycle x={180} y={92} r={58} color={C.accent} spin />
    <g className="art-pulse">
      <path d="M198 72 C178 72 163 80 163 97 C163 105 167 110 171 113 C188 114 201 102 198 72 Z" fill={C.forest} />
      <path d="M168 112 C173 99 181 90 190 83" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
    </g>
    <At x={38} y={F} s={1.15}><Ingot /></At>
    <At x={47} y={F - 16} s={0.9}><Ingot tone="steel" /></At>
    <At x={286} y={F} s={1.2}><Bale /></At>
    <At x={289} y={F - 26}><Bale /></At>
    <At x={252} y={F} s={0.7}><Board /></At>
    <At x={86} y={F} s={0.72}><Laptop lit /></At>
  </Stage>
);

/* ---------- The four main services ---------- */

/** Doorstep pickup: old electronics drop into SKV's bin outside a home and shop. */
export const DoorstepScene = (p: SceneProps) => (
  <Stage {...p}>
    <path d="M24 190 V92 L78 52 L132 92 V190 Z" fill="#f7fbf3" />
    <path d="M14 98 L78 48 L142 98" fill="none" stroke={C.forest} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
    <rect x="62" y="130" width="34" height="60" rx="2" fill={C.forest} />
    <circle cx="89" cy="161" r="2" fill={C.gold} />
    <rect x="40" y="104" width="24" height="18" rx="2" fill="#9fd0b0" className="art-window" />
    <rect x="94" y="104" width="24" height="18" rx="2" fill="#9fd0b0" />
    <rect x="140" y="104" width="86" height="86" fill="#fff" />
    <path d="M134 104 H232 L224 126 H142 Z" fill={C.accent} />
    <path d="M154 104 L157 126 H171 L170 104 Z M188 104 L188 126 H203 L206 104 Z" fill="#fff" opacity="0.85" />
    <rect x="152" y="136" width="62" height="38" rx="2" fill="#bfe0cb" />
    <g className="art-drop"><At x={256} y={134} s={0.8}><Monitor /></At></g>
    <Anim name="drop" delay={-2.3}><At x={300} y={136}><Phone /></At></Anim>
    <Anim name="drop" delay={-4.6}><At x={262} y={134} s={0.8}><Laptop /></At></Anim>
    <At x={240} y={F}><Crate w={98} h={56} label /></At>
  </Stage>
);

/** Bulk IT: racks and laptops ticked off a list. */
export const CorporateScene = (p: SceneProps) => (
  <Stage {...p}>
    <At x={30} y={F} s={1.24}><ServerRack units={6} /></At>
    <At x={134} y={F}><Laptop /></At>
    <At x={138} y={F - 6}><Laptop /></At>
    <At x={134} y={F - 12} s={1.05}><Laptop lit /></At>
    <g transform="translate(222 38)">
      <rect width="112" height="140" rx="8" fill="#fff" stroke={C.steel} strokeWidth="1.5" />
      <rect x="34" y="-8" width="44" height="17" rx="5" fill={C.forest} />
      {["Laptops", "Servers", "Drives", "Records"].map((t, i) => (
        <g key={t} transform={`translate(14 ${31 + i * 27})`}>
          <rect y="-10" width="16" height="16" rx="4" fill={C.mint} />
          <path d="M3.6 -2 L7 1.6 L13 -5.4" pathLength={1} fill="none" stroke={C.forest} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="art-draw" style={{ animationDelay: `${i * 0.45}s` }} />
          <text x="25" y="2.6" fontSize="12" fill={C.night} style={{ ...sign, fontWeight: 700 }}>{t}</text>
        </g>
      ))}
    </g>
  </Stage>
);

/** Degaussing: drives pass through the magnetic coil and come out blank. */
export const DegaussScene = (p: SceneProps) => (
  <Stage {...p}>
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M180 ${62 - i * 13} C ${96 - i * 22} ${26 - i * 8} ${62 - i * 14} ${128} 126 ${146 + i * 2} M180 ${62 - i * 13} C ${264 + i * 22} ${26 - i * 8} ${298 + i * 14} ${128} 234 ${146 + i * 2}`}
        fill="none"
        stroke={C.accent}
        strokeWidth="2.4"
        strokeDasharray="8 6"
        className="art-dash"
        opacity={0.75 - i * 0.2}
      />
    ))}
    <clipPath id="dg-in"><rect x="0" y="80" width="180" height="90" /></clipPath>
    <clipPath id="dg-out"><rect x="180" y="80" width="180" height="90" /></clipPath>
    <g clipPath="url(#dg-in)">
      <Belt from={14} to={298} y={154} dur={10}>
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <Drive />
            <text x="23" y="-39" textAnchor="middle" fontSize="12" fill={C.forest} style={sign}>1011</text>
          </g>
        ))}
      </Belt>
    </g>
    <g clipPath="url(#dg-out)">
      <Belt from={14} to={298} y={154} dur={10}>
        {[0, 1, 2].map((k) => (
          <g key={k} opacity="0.75">
            <Drive />
            <path d="M12 -42 H34" stroke={C.slate} strokeWidth="2.4" strokeDasharray="4 4" />
          </g>
        ))}
      </Belt>
    </g>
    <At x={10} y={154}><BeltBed w={340} legs={28} /></At>
    <path d="M138 154 V94 Q138 62 180 62 Q222 62 222 94 V154 H202 V98 Q202 84 180 84 Q158 84 158 98 V154 Z" fill={C.deep} />
    {[76, 88].map((y) => <path key={y} d={`M${y === 76 ? 149 : 139} ${y} H${y === 76 ? 211 : 221}`} stroke={C.copper} strokeWidth="5" strokeLinecap="round" />)}
    <path d="M138 104 H158 M138 116 H158 M138 128 H158 M202 104 H222 M202 116 H222 M202 128 H222" stroke={C.copper} strokeWidth="5" />
    <rect x="158" y="98" width="44" height="56" fill={C.leaf} className="art-glow" />
  </Stage>
);

/** Office clearance: partitions, desks and ceiling lights lift away, leaving the outline. */
export const ClearanceScene = (p: SceneProps) => (
  <Stage {...p}>
    <rect x="30" y="34" width="300" height="156" rx="4" fill="#f7fbf3" opacity="0.9" />
    <rect x="30" y="34" width="300" height="12" fill={C.forest} opacity="0.85" />
    {[56, 236].map((x) => <rect key={x} x={x} y="46" width="62" height="6" rx="2" fill={C.leaf} />)}
    <rect x="52" y="66" width="70" height="46" rx="2" fill="#bfe0cb" />
    <path d="M87 66 V112 M52 89 H122" stroke="#fff" strokeWidth="3" />
    <g fill="none" stroke={C.forest} strokeWidth="1.8" strokeDasharray="5 5" opacity="0.45">
      <path d="M138 116 H204 V190 M72 146 H132 V190 H72 Z" />
    </g>
    <g className="art-visit" style={move(-4, -54, -0.4)}>
      <rect x="138" y="114" width="8" height="76" rx="2" fill={C.slate} />
      <rect x="146" y="118" width="58" height="52" rx="2" fill={C.leaf} />
      <rect x="204" y="114" width="8" height="76" rx="2" fill={C.slate} />
    </g>
    <g className="art-visit" style={move(112, 0)}>
      <rect x="66" y="146" width="74" height="7" rx="2" fill={C.copper} />
      <path d="M73 153 V190 M133 153 V190" stroke={C.slate} strokeWidth="5" />
      <At x={74} y={146} s={0.8}><Monitor /></At>
    </g>
    <At x={246} y={F}><Crate w={86} h={42} label /></At>
    <At x={256} y={F - 44} s={0.8}><Board /></At>
    <g transform="translate(300 140)"><g className="art-tilt"><path d="M0 6 V-34" stroke={C.slate} strokeWidth="5" strokeLinecap="round" /><path d="M-16 -44 H12 Q18 -44 20 -36 L-16 -33 Z" fill={C.ink} /></g></g>
  </Stage>
);

/* ---------- Data and IT assets ---------- */

const rows = ["Payroll", "Customers", "Contracts", "Email"];

/** Certified erasure: files clear line by line, the ring completes and the certificate is stamped. */
export const EraseScene = (p: SceneProps) => (
  <Stage {...p} floor={false} box="0 0 560 400">
    <circle cx="270" cy="200" r="186" fill={C.accent} opacity="0.12" />
    <circle cx="270" cy="200" r="144" fill={C.accent} opacity="0.14" />
    <rect x="70" y="62" width="380" height="250" rx="16" fill={C.steelDark} />
    <rect x="81" y="73" width="358" height="226" rx="8" fill="#0b2417" />
    <path d="M34 312 H486 L470 334 Q468 338 462 338 H58 Q52 338 50 334 Z" fill={C.steel} />
    <rect x="222" y="312" width="76" height="8" rx="4" fill={C.steelDark} />
    {rows.map((r, i) => (
      <g key={r} transform={`translate(104 ${100 + i * 46})`}>
        <rect width="158" height="34" rx="7" fill="#15402a" />
        <g className="art-fade-away" style={{ animationDelay: `${i * 0.35}s` }}>
          <path d="M12 9 H20 L25 14 V25 H12 Z" fill={C.leaf} />
          <text x="35" y="21.5" fontSize="13" fill="#e7f4e0" style={{ ...sign, fontWeight: 600 }}>{r}</text>
        </g>
        <path d="M14 17 H144" pathLength={1} stroke={C.accent} strokeWidth="2.5" strokeLinecap="round" className="art-draw" style={{ animationDelay: `${i * 0.35}s` }} />
      </g>
    ))}
    <g transform="translate(352 178)">
      <circle r="58" fill="none" stroke="#1d4a33" strokeWidth="12" />
      <g transform="rotate(-90)">
        <circle r="58" fill="none" stroke={C.leaf} strokeWidth="12" strokeLinecap="round" pathLength={1} className="art-draw" />
      </g>
      <path d="M0 -32 L25 -22 V-3 Q25 19 0 31 Q-25 19 -25 -3 V-22 Z" fill={C.accent} />
      <path d="M-11 -1 L-3 8 L12 -9" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <text y="88" textAnchor="middle" fontSize="14" fill="#e7f4e0" style={{ ...sign, fontWeight: 700 }}>Data erased</text>
    </g>
    <g className="art-float">
      <At x={416} y={394} s={1.38}><Certificate /></At>
    </g>
    <At x={14} y={384} s={1.35}><Drive /></At>
  </Stage>
);

/* ---------- Heroes of the other main pages ---------- */

/** Services: four kinds of job, one SKV team. */
export const HubScene = (p: SceneProps) => (
  <Stage {...p} floor={false} box="0 0 560 360">
    <ellipse cx="280" cy="180" rx="262" ry="160" fill={C.leaf} opacity="0.18" />
    {["M280 180 C 210 180 200 84 126 84", "M280 180 C 350 180 360 84 434 84", "M280 180 C 210 180 200 282 126 282", "M280 180 C 350 180 360 282 434 282"].map((d) => (
      <g key={d} fill="none" strokeLinecap="round">
        <path d={d} stroke="#fff" strokeWidth="9" />
        <path d={d} stroke={C.accent} strokeWidth="3" strokeDasharray="7 7" className="art-dash" />
      </g>
    ))}
    {[[28, 22], [366, 22], [28, 220], [366, 220]].map(([x, y]) => (
      <rect key={`${x}${y}`} x={x} y={y} width="166" height="120" rx="18" fill="#fff" stroke={C.mint} strokeWidth="2" />
    ))}
    <g className="art-float"><At x={54} y={118}><Laptop lit /></At><At x={126} y={118} s={1.15}><Phone /></At></g>
    <Anim name="float" delay={-1.4}><At x={416} y={130} s={0.82}><ServerRack units={6} /></At></Anim>
    <Anim name="float" delay={-2.8}><At x={70} y={312} s={1.75}><Drive /></At></Anim>
    <g transform="translate(396 312)">
      <rect x="0" y="-54" width="7" height="54" rx="2" fill={C.slate} />
      <rect x="7" y="-50" width="44" height="36" rx="2" fill={C.leaf} />
      <rect x="51" y="-54" width="7" height="54" rx="2" fill={C.slate} />
      <path d="M62 -28 H108 M66 -28 V0 M104 -28 V0" stroke={C.copper} strokeWidth="5" />
      <At x={66} y={-30} s={0.62}><Monitor /></At>
    </g>
    <circle cx="280" cy="180" r="62" fill={C.night} />
    <circle cx="280" cy="180" r="62" fill="none" stroke={C.leaf} strokeWidth="3" strokeDasharray="6 8" className="art-dash" />
    <Recycle x={280} y={166} r={25} color={C.leaf} spin />
    <text x="280" y="212" textAnchor="middle" fontSize="19" fill="#fff" style={sign}>SKV</text>
  </Stage>
);

/** Contact: a truck runs the route between SKV's two cities. */
export const RouteScene = (p: SceneProps) => (
  <Stage {...p} floor={false} box="0 0 560 210">
    <path d="M0 170 Q140 128 280 156 T560 140 V210 H0 Z" fill={C.leaf} opacity="0.28" />
    <g fill={C.accent} opacity="0.3">
      <path d="M22 166 V96 H44 V70 H70 V120 H92 V166 Z M452 160 V78 H476 V112 H498 V60 H520 V160 Z" />
    </g>
    <path d="M0 184 H560" stroke={C.night} strokeWidth="26" />
    <path d="M0 184 H560" stroke={C.leaf} strokeWidth="3" strokeDasharray="14 14" className="art-dash" />
    {([[86, "Chennai"], [474, "Mumbai"]] as const).map(([x, name], i) => (
      <g key={name}>
        <Anim name="float" delay={-i * 2}>
          <g transform={`translate(${x} 112)`}>
            <path d="M0 40 C-10 22 -25 12 -25 -8 A25 25 0 0 1 25 -8 C25 12 10 22 0 40 Z" fill={C.forest} />
            <circle cy="-8" r="10" fill="#fff" />
          </g>
        </Anim>
        <Tag x={x} y={60} w={84}>{name}</Tag>
      </g>
    ))}
    <g transform="translate(194 176)"><g className="art-visit" style={{ ...move(70, 0), animationDuration: "9s" }}><g className="art-bob"><Truck /></g></g></g>
  </Stage>
);

const building = (x: number, w: number, h: number, fill: string, top: ReactNode, body: ReactNode) => (
  <g transform={`translate(${x} 214)`}>
    {top}
    <rect y={-h} width={w} height={h} fill={fill} />
    {body}
  </g>
);
const panes = (cols: number, nrows: number, x: number, y: number, dx: number, dy: number, w: number, h: number, fill: string) =>
  Array.from({ length: cols * nrows }, (_, i) => (
    <rect key={i} x={x + (i % cols) * dx} y={y + Math.floor(i / cols) * dy} width={w} height={h} rx="1.5" fill={fill} className={i % 5 === 2 ? "art-window" : undefined} style={i % 5 === 2 ? { animationDelay: `${-i * 0.8}s` } : undefined} />
  ));

/** Industries: one collection round past a bank, IT park, factory, data centre, campus and public office. */
export function CityLine({ label, className = "" }: SceneProps) {
  return (
    <ArtFrame className={`overflow-hidden ${className}`}>
      <div className="art-pan max-md:w-[66rem]">
        <svg viewBox="0 0 1440 248" role="img" aria-label={label} className="block h-auto w-full">
          <path d="M0 214 Q180 150 380 182 T820 168 T1200 182 T1440 160 V214 Z" fill="#cfe7c1" />
          <path className="art-cloud" d="M560 40 q4 -16 22 -14 q10 -15 27 -5 q20 -2 19 15 q0 8 -8 8 h-52 q-9 0 -8 -4Z" fill="#fff" />
          {building(40, 190, 92, "#f6faf2", <><path d="M-10 -92 L95 -148 L200 -92 Z" fill={C.forest} /><circle cx="95" cy="-112" r="11" fill={C.gold} /></>, <>{[16, 54, 92, 130, 162].map((x) => <rect key={x} x={x} y="-80" width="13" height="74" fill={C.steel} />)}<rect x="-8" y="-6" width="206" height="6" fill={C.slate} /></>)}
          {building(292, 96, 184, C.deep, null, panes(4, 9, 9, -174, 21, 18, 15, 11, "#9fd0b0"))}
          {building(394, 74, 138, C.forest, null, panes(3, 7, 9, -128, 21, 18, 15, 11, "#d3ecd9"))}
          {building(528, 200, 84, "#f6faf2", <><path d="M0 -84 V-116 L50 -84 V-116 L100 -84 V-116 L150 -84 V-116 L200 -84 Z" fill={C.slate} /><rect x="160" y="-160" width="18" height="70" fill={C.steelDark} /></>, <><rect x="14" y="-56" width="52" height="56" fill={C.forest} />{panes(4, 1, 82, -58, 28, 20, 20, 20, "#9fd0b0")}</>)}
          {building(790, 180, 96, C.ink, <rect x="20" y="-106" width="140" height="12" fill={C.slate} />, <>{[12, 52, 92, 132].map((x) => <At key={x} x={x} y={-4} s={0.48}><ServerRack units={10} /></At>)}</>)}
          {building(1030, 170, 90, "#f6faf2", <><path d="M-6 -90 H176 L164 -106 H6 Z" fill={C.accent} /><rect x="66" y="-138" width="38" height="36" fill="#f6faf2" /><path d="M58 -136 L85 -160 L112 -136 Z" fill={C.forest} /><circle cx="85" cy="-120" r="9" fill="#fff" stroke={C.forest} strokeWidth="2.5" /><path d="M85 -126 V-120 L89 -118" stroke={C.forest} strokeWidth="1.8" fill="none" /></>, <><rect x="72" y="-38" width="26" height="38" fill={C.forest} />{panes(2, 2, 12, -78, 28, 34, 19, 22, "#9fd0b0")}{panes(2, 2, 112, -78, 28, 34, 19, 22, "#9fd0b0")}</>)}
          {building(1256, 150, 78, "#f6faf2", <><path d="M35 -78 A40 40 0 0 1 115 -78 Z" fill={C.forest} /><path d="M75 -118 V-150" stroke={C.slate} strokeWidth="3" /><path d="M75 -150 H100 V-136 H75 Z" fill={C.leaf} /><rect x="-4" y="-84" width="158" height="8" fill={C.slate} /></>, <>{[14, 40, 66, 92, 118].map((x) => <rect key={x} x={x} y="-70" width="12" height="62" fill={C.steel} />)}</>)}
          <rect y="214" width="1440" height="34" fill={C.night} />
          <path d="M0 232 H1440" stroke={C.leaf} strokeWidth="3" strokeDasharray="14 14" className="art-dash" opacity="0.6" />
          <g transform="translate(0 226)"><g className="art-round"><g className="art-bob"><At x={0} y={0} s={0.8}><Truck /></At></g></g></g>
        </svg>
      </div>
    </ArtFrame>
  );
}

/** About: the material loop that turns behind the team photo. */
export const LoopRing = ({ className = "" }: { className?: string }) => (
  <ArtFrame className={className}>
    <svg viewBox="0 0 600 600" aria-hidden="true" className="block size-full">
      <circle cx="300" cy="300" r="262" fill="none" stroke={C.accent} strokeWidth="2.5" strokeDasharray="7 7" className="art-dash" opacity="0.5" />
      <g className="art-loop">
        <circle cx="300" cy="300" r="262" fill="none" />
        {[<At key="a" x={-32} y={18}><Laptop lit /></At>, <At key="b" x={-22} y={15}><Board /></At>, <At key="c" x={-18} y={7}><Ingot /></At>, <At key="d" x={-16} y={11}><Bale /></At>].map((c, i) => (
          <g key={i} transform={`rotate(${i * 90 + 45} 300 300) translate(300 38)`}>
            <circle r="40" fill="#fff" stroke={C.mint} strokeWidth="2" />
            <g transform={`rotate(${-(i * 90 + 45)})`}><g className="art-loop-back"><g transform="scale(.86)">{c}</g></g></g>
          </g>
        ))}
      </g>
    </svg>
  </ArtFrame>
);
