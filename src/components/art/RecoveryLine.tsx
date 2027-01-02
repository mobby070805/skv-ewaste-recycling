import type { ReactNode } from "react";
import { ArtFrame } from "./ArtFrame";
import { At, Bale, Belt, BeltBed, Board, C, Certificate, Drive, Ingot, Laptop, Monitor, Phone, Recycle, Tag, Truck, sign } from "./parts";

const GROUND = 226;

const Skyline = () => (
  <g fill="#d9ebcf">
    <path d="M0 226 V150 H34 V118 H74 V160 H98 V226 Z M300 226 V160 H332 V128 H372 V170 H404 V146 H446 V226 Z M560 226 V138 H596 V112 H632 V156 H668 V226 Z M1130 226 V150 H1168 V122 H1204 V168 H1240 V226 Z M1330 226 V140 H1372 V110 H1412 V158 H1440 V226 Z" opacity="0.75" />
    <path d="M0 226 Q190 176 400 204 T820 196 T1200 202 T1440 190 V226 Z" fill="#c6e2b6" />
  </g>
);

const Tree = () => (
  <g>
    <rect x="-2" y="-20" width="4" height="20" fill={C.slate} />
    <g className="art-sway">
      <circle cy="-32" r="15" fill={C.accent} />
      <circle cx="-9" cy="-24" r="10" fill={C.forest} />
      <circle cx="9" cy="-25" r="9.5" fill="#58b13f" />
    </g>
  </g>
);

export const Office = () => (
  <g>
    <rect x="34" y="-188" width="128" height="188" rx="4" fill={C.deep} />
    <rect x="42" y="-180" width="112" height="180" fill="#0f5a2f" />
    {Array.from({ length: 24 }, (_, i) => {
      const lit = [1, 6, 8, 11, 15, 18, 21].includes(i);
      return (
        <rect
          key={i}
          x={50 + (i % 4) * 25.6}
          y={-172 + Math.floor(i / 4) * 22}
          width="19"
          height="14"
          rx="1.5"
          fill={lit ? "#f1f6d8" : "#9fd0b0"}
          className={lit ? "art-window" : undefined}
          style={lit ? { animationDelay: `${-i * 0.9}s` } : undefined}
        />
      );
    })}
    <rect x="162" y="-112" width="94" height="112" rx="3" fill="#f3f7ef" />
    <rect x="162" y="-112" width="94" height="9" rx="3" fill={C.accent} />
    <rect x="174" y="-92" width="70" height="92" fill={C.ink} />
    <path d="M174 -84 H244 M174 -76 H244" stroke={C.slate} strokeWidth="2" />
    <At x={180} y={0} s={0.72}><Monitor /></At>
    <At x={182} y={-38} s={0.62}><Laptop /></At>
  </g>
);

/** The SKV plant: devices go in on the left of the window, are scanned, and leave as parts. */
const Plant = () => (
  <g>
    <path d="M0 -118 V-146 L58 -118 V-146 L116 -118 V-146 L174 -118 V-146 L232 -118 V-146 L290 -118 V-146 L348 -118 Z" fill={C.deep} />
    {[0, 58, 116, 174, 232, 290].map((x) => (
      <path key={x} d={`M${x + 4} -138 L${x + 42} -120 H${x + 4} Z`} fill="#9fd0b0" />
    ))}
    <rect y="-120" width="348" height="120" fill="#f6faf2" />
    <rect y="-120" width="348" height="27" fill="#fff" />
    <path d="M0 -93 H348" stroke={C.accent} strokeWidth="3" />
    <Recycle x={100} y={-107} r={9.5} color={C.accent} spin />
    <text x="117" y="-101" fontSize="16.5" fill={C.forest} letterSpacing="1" style={sign}>
      SKV E-WASTE
    </text>
    {/* Truck bay, dark so the truck drives in behind the wall */}
    <rect y="-80" width="18" height="80" fill={C.ink} />
    <rect x="32" y="-84" width="284" height="66" rx="5" fill="#123a25" />
    <clipPath id="rl-in">
      <rect x="32" y="-84" width="142" height="66" />
    </clipPath>
    <clipPath id="rl-out">
      <rect x="174" y="-84" width="142" height="66" />
    </clipPath>
    <g clipPath="url(#rl-in)">
      <Belt from={-34} to={326} y={-30} dur={12}>
        {[<g key="a"><g transform="scale(.8)"><Laptop lit /></g><text x="26" y="-36" textAnchor="middle" fontSize="9.5" fill={C.leaf} style={sign}>10110</text></g>, <g key="b"><g transform="scale(.9)"><Drive /></g><text x="21" y="-34" textAnchor="middle" fontSize="9.5" fill={C.leaf} style={sign}>10110</text></g>, <g key="c"><g transform="scale(.72)"><Monitor /></g><text x="22" y="-42" textAnchor="middle" fontSize="9.5" fill={C.leaf} style={sign}>10110</text></g>, <g key="d"><Phone /><text x="9" y="-39" textAnchor="middle" fontSize="9.5" fill={C.leaf} style={sign}>10110</text></g>, <g key="e"><g transform="scale(.8)"><Laptop /></g><text x="26" y="-36" textAnchor="middle" fontSize="9.5" fill={C.leaf} style={sign}>10110</text></g>]}
      </Belt>
    </g>
    <g clipPath="url(#rl-out)">
      <Belt from={-34} to={326} y={-30} dur={12}>
        {[<g key="a" transform="scale(.9)"><Board /></g>, <Ingot key="b" />, <g key="c" transform="scale(.9)"><Bale /></g>, <g key="d" transform="scale(.8)"><Ingot tone="steel" /></g>, <g key="e" transform="scale(.8)"><Board /></g>]}
      </Belt>
    </g>
    <At x={32} y={-30}><BeltBed w={284} /></At>
    <rect x="150" y="-80" width="48" height="50" rx="6" fill={C.leaf} className="art-glow" />
    <path d="M158 -30 V-74 Q158 -80 164 -80 H184 Q190 -80 190 -74 V-30" fill="none" stroke="#fff" strokeWidth="6" />
    <path d="M161 -34 H187" stroke="#fff" strokeWidth="3" className="art-scan" />
    <rect x="332" y="-58" width="16" height="36" fill={C.ink} />
  </g>
);

/** The scene's main message: data is erased at SKV's plant. Sits over the scanner. */
const PlantBadge = ({ children }: { children: string }) => (
  <g transform="translate(934 40)">
    <g className="art-float">
      <rect x="-122" y="-25" width="244" height="50" rx="25" fill="none" stroke={C.accent} strokeWidth="2.5" className="art-halo" />
      <path d="M-10 22 L0 36 L10 22 Z" fill={C.forest} />
      <rect x="-122" y="-25" width="244" height="50" rx="25" fill={C.forest} />
      <circle cx="-97" r="18" fill="#fff" />
      <path d="M-97 -11.5 L-87 -7.5 V-0.5 Q-87 7.5 -97 12 Q-107 7.5 -107 -0.5 V-7.5 Z" fill={C.accent} />
      <path d="M-101.5 -0.5 L-98 3 L-92 -4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="20" y="6.5" textAnchor="middle" fontSize="18.5" fill="#fff" style={sign}>{children}</text>
    </g>
  </g>
);

/** Ribbons of light that stream from the back of a moving truck. */
const Trail = () => (
  <g fill="none" strokeLinecap="round" strokeWidth="3.5">
    {[[-72, 74, C.leaf], [-54, 110, C.accent], [-36, 86, C.leaf], [-20, 128, C.accent]].map(([y, len, color], i) => (
      <path key={i} d={`M-8 ${y} q${-Number(len) / 4} -7 ${-Number(len) / 2} 0 t${-Number(len) / 2} 0`} stroke={String(color)} strokeDasharray="18 10" className="art-dash" opacity={0.75 - i * 0.1} />
    ))}
  </g>
);

type RoadProps = { label?: string; building?: ReactNode; pile?: ReactNode; badge?: string };

const Scene = ({ label, building = <Office />, pile, badge = "We erase your data" }: RoadProps) => (
  <svg viewBox="0 0 1440 260" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} className="block h-auto w-full overflow-visible lg:h-full">
    {/* On a wide, short window the scene is drawn smaller, so the town and the road carry on past both ends. */}
    {[-1440, 0, 1440].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <Skyline />
        <rect y={GROUND} width="1441" height="34" fill={C.night} />
      </g>
    ))}
    {[-60, -210, 1510, 1640].map((x, i) => (
      <At key={x} x={x} y={GROUND} s={i % 2 ? 1.1 : 0.85}><Tree /></At>
    ))}
    <g fill="#fff">
      <path className="art-cloud" d="M420 54 q4 -16 22 -14 q10 -15 27 -5 q20 -2 19 15 q0 8 -8 8 h-52 q-9 0 -8 -4Z" />
      <path className="art-cloud" style={{ animationDelay: "-9s" }} d="M640 34 q3 -13 18 -11 q8 -12 22 -4 q16 -2 15 12 q0 7 -6 7 h-42 q-8 0 -7 -4Z" opacity="0.8" />
    </g>
    <path d={`M270 ${GROUND + 15} H770`} stroke={C.leaf} strokeWidth="3" strokeDasharray="22 18" opacity="0.5" />
    <At x={318} y={GROUND}><Tree /></At>
    <At x={668} y={GROUND} s={1.15}><Tree /></At>
    <At x={34} y={GROUND} s={0.9}><Tree /></At>
    {/* Two trucks, half a loop apart, glide without stopping from behind the office to behind the plant's wall. */}
    <g transform={`translate(0 ${GROUND})`}>
      {/* Nothing shows left of the office, where each loop begins. */}
      <clipPath id="truck-road">
        <rect x="150" y="-200" width="960" height="240" />
      </clipPath>
      <g clipPath="url(#truck-road)">
        {[0, -8].map((delay) => (
          <g key={delay} className="art-truck" style={{ animationDelay: `${delay}s`, transform: `translateX(${delay ? 430 : 90}px)` }}>
            <g transform="scale(1.1)">
              <Trail />
              <g className="art-bob"><Truck /></g>
            </g>
          </g>
        ))}
      </g>
    </g>
    <At x={40} y={GROUND}>{building}</At>
    <At x={760} y={GROUND}><Plant /></At>
    <PlantBadge>{badge}</PlantBadge>
    {/* Recovered material rolls out to the stacks */}
    <Belt from={1100} to={1214} y={196} dur={5}>
      {[<g key="a" transform="scale(.8)"><Ingot /></g>, <g key="b" transform="scale(.75)"><Bale /></g>]}
    </Belt>
    <At x={1106} y={196}><BeltBed w={134} legs={22} /></At>
    <g transform={`translate(1262 ${GROUND})`}>
      <rect x="-6" y="-5" width="154" height="5" fill={C.copper} opacity="0.55" />
      <At x={0} y={-5}><Ingot /></At>
      <At x={5} y={-19} s={0.72}><Ingot tone="steel" /></At>
      <At x={8} y={-29} s={0.58}><Ingot /></At>
      <At x={50} y={-5} s={1.1}><Bale /></At>
      <At x={54} y={-29} s={0.9}><Bale /></At>
      <At x={98} y={-5}><Board /></At>
      <At x={102} y={-35} s={0.8}><Board /></At>
    </g>
    <g transform="translate(1148 148)">
      <g className="art-float"><Certificate /></g>
    </g>
    <At x={1420} y={GROUND} s={0.9}><Tree /></At>
    <Tag x={1344} y={136} w={150}>Metals, plastics, parts</Tag>
    {pile && <At x={312} y={GROUND + 4} s={0.92}>{pile}</At>}
  </svg>
);

/**
 * The homepage's main illustration: old equipment leaves an office, SKV's
 * truck takes it to the plant, and it comes out as recovered material with a
 * certificate. Desktop shows the whole scene; on phones it is drawn larger
 * and the view glides along it. From lg up the parent sets its height.
 */
export function RecoveryLine({ className = "" }: { className?: string }) {
  return (
    <ArtFrame className={`overflow-hidden ${className}`}>
      <div className="art-pan max-md:w-[66rem] lg:absolute lg:inset-0">
        <Scene label="Old computers leave an office, travel in SKV trucks to the recycling plant, have their data erased, and come out as recovered metals, plastics and parts with a certificate" />
      </div>
    </ArtFrame>
  );
}

/** The same road for other pages, with their own building, items at the kerb and message (see service.tsx). */
export function RoadScene({ className = "", ...scene }: RoadProps & { className?: string }) {
  return (
    <ArtFrame className={`overflow-hidden ${className}`}>
      <div className="art-pan max-md:w-[66rem] lg:absolute lg:inset-0">
        <Scene {...scene} />
      </div>
    </ArtFrame>
  );
}
