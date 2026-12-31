import type { ReactNode } from "react";

/**
 * Ad page hero illustrations. Each one is a drawn version of the client's own
 * banner for that page and says the same thing:
 *   e-waste (both regions)  old IT equipment <-> rupee wallet and gold coins
 *   corporate, Chennai      the same with a server rack and a recycling mark
 *   corporate, Tamil Nadu   office IT -> recycling: bulk pickup, secure, green
 *   degaussing, Chennai     drives, the lit degausser, "Data permanently destroyed"
 *   degaussing, Tamil Nadu  locked laptop, drives, "Data erased", certificate
 *   demolition, Chennai     old computers and a recycling bin; crew opening a wall
 *   demolition, Tamil Nadu  crew taking down partitions and ceiling panels
 * All are drawn on one 360 x 132 stage with the floor at y = 118.
 */

const FLOOR = 118;
const INK = "#1f2a25";
const text = { fontFamily: "var(--font-hero)", fontWeight: 800, textAnchor: "middle" as const };

/** Places a drawing whose own origin is the bottom-left corner. */
const At = ({ x, y = FLOOR, s = 1, children }: { x: number; y?: number; s?: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
);

/* ---------- Office IT ---------- */

const Monitor = () => (
  <g>
    <path d="M30 -14 H42 L44 -3 H28 Z" fill="#aab4ae" />
    <rect x="20" y="-4" width="32" height="4" rx="2" fill="#8d9891" />
    <rect y="-60" width="72" height="47" rx="3.5" fill="#cfd6d2" />
    <rect x="2" y="-58" width="68" height="43" rx="2.5" fill={INK} />
    <rect x="5" y="-55" width="62" height="35" rx="1" fill="#0f1713" />
    <path d="M5 -55 H40 L22 -20 H5 Z" fill="#ffffff" opacity="0.1" />
    <circle cx="65" cy="-17.5" r="1.1" fill="#6be07c" />
  </g>
);

const Laptop = ({ screen }: { screen?: ReactNode }) => (
  <g>
    <rect x="6" y="-39" width="52" height="35" rx="3" fill="#cfd6d2" />
    <rect x="8" y="-37" width="48" height="31" rx="1.5" fill="#0f1713" />
    {screen ?? <path d="M8 -37 H34 L22 -6 H8 Z" fill="#ffffff" opacity="0.1" />}
    <path d="M4 -5 H60 L65 -1.5 Q65 0 63 0 H1 Q-1 0 -1 -1.5 Z" fill="#e6ebe8" stroke="#aab4ae" strokeWidth="0.8" />
    <path d="M10 -3.4 H54" stroke="#8d9891" strokeWidth="1.4" strokeDasharray="2.4 1.2" />
  </g>
);

const Tower = () => (
  <g>
    <rect y="-56" width="28" height="56" rx="2.5" fill="#2c3933" />
    <rect x="28" y="-54" width="7" height="54" rx="1.5" fill="#46554d" />
    <path d="M4 -49 H24 M4 -42 H24 M4 -35 H24" stroke="#5b6b62" strokeWidth="3.4" />
    <circle cx="14" cy="-20" r="3.4" fill="none" stroke="#4fd06a" strokeWidth="1.5" />
    <path d="M6 -9 H22 M6 -5.5 H22" stroke="#46554d" strokeWidth="1.4" />
  </g>
);

const Rack = () => (
  <g>
    <rect y="-98" width="42" height="98" rx="2.5" fill="#3a4741" />
    <rect x="42" y="-95" width="14" height="95" rx="1.5" fill="#26312c" />
    <rect x="3" y="-95" width="36" height="92" rx="1" fill="#0f1713" />
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i} transform={`translate(5 ${-93 + i * 10})`}>
        <rect width="32" height="7.6" rx="1" fill="#33423a" />
        <path d="M3 3.8 H14" stroke="#6b7a72" strokeWidth="1.8" strokeDasharray="1.6 1" />
        <path d="M19 3.8 H29" stroke="#4fe07a" strokeWidth="2" strokeDasharray="2 1.4" />
      </g>
    ))}
  </g>
);

const Printer = () => (
  <g>
    <rect x="9" y="-42" width="34" height="13" rx="2" fill="#ffffff" stroke="#b7c1bb" />
    <rect y="-32" width="52" height="32" rx="3.5" fill="#eef2ef" stroke="#b7c1bb" />
    <rect x="7" y="-18" width="38" height="4" rx="1" fill={INK} />
    <path d="M10 -16 H42 L45 -7 H7 Z" fill="#ffffff" stroke="#c6d2ca" />
    <rect x="37" y="-28" width="9" height="4" rx="1" fill="#3d9f25" />
  </g>
);

const Switches = ({ n = 3 }: { n?: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 2} ${-9 - i * 9})`}>
        <rect width="44" height="8.4" rx="1.3" fill={i % 2 ? "#3a4741" : "#8d9891"} />
        <path d="M4 4.2 H30" stroke="#0f1713" strokeWidth="3.4" strokeDasharray="2.6 1.2" />
        <path d="M34 4.2 H41" stroke="#4fe07a" strokeWidth="2" strokeDasharray="1.8 1.2" />
      </g>
    ))}
  </g>
);

/* ---------- Value and recycling ---------- */

/** The three chasing arrows, centred on 0,0 and about 44 wide. */
const RecycleMark = ({ fill = "#3d9f25" }: { fill?: string }) => (
  <g>
    {[0, 120, 240].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <path d="M-10.5 -8.5 L-4.5 -18 Q0 -23 4.5 -18 L8 -12" fill="none" stroke={fill} strokeWidth="7" strokeLinejoin="round" />
        <path d="M15.5 -14.5 L12.5 -1.5 L1 -8 Z" fill={fill} />
      </g>
    ))}
  </g>
);

const Coins = ({ x, n }: { x: number; n: number }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${x} ${-7 - i * 6.4})`}>
        <path d="M-13 0 V4 A13 4.4 0 0 0 13 4 V0 Z" fill="#d18f00" />
        <ellipse rx="13" ry="4.4" fill="#ffcf4a" stroke="#e09a00" strokeWidth="0.9" />
      </g>
    ))}
  </g>
);

/** Rupee wallet with coins in front and yellow "shine" strokes, as in the banner. */
const Wallet = () => (
  <g>
    <g className="lpd-float">
      <path d="M24 -70 Q34 -84 58 -84 L62 -66 Z" fill="#4cb83a" />
      <rect x="8" y="-72" width="74" height="58" rx="9" fill="#0a5c1f" />
      <path d="M12 -66 H80" stroke="#e9f7e0" strokeWidth="3" />
      <rect x="5" y="-64" width="79" height="56" rx="9" fill="#2f9a2f" />
      <rect x="5" y="-64" width="79" height="28" rx="9" fill="#ffffff" opacity="0.12" />
      <path d="M37 -53 H59 M37 -45 H59 M41 -53 C55 -53 55 -37 41 -37 H38 L53 -22" fill="none" stroke="#ffffff" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M82 -84 L85 -93 M89 -79 L97 -86 M92 -71 L101 -73" stroke="#ffb81c" strokeWidth="3.6" strokeLinecap="round" />
    </g>
    <Coins x={2} n={3} />
    <Coins x={24} n={2} />
  </g>
);

/** The pair of green arrows circling between equipment and cash. */
const Cycle = () => (
  <g fill="url(#hs-arrow)">
    {[0, 180].map((a) => (
      <path key={a} transform={`rotate(${a} 221 68)`} d="M178 38 Q206 8 243 31 L249 21 L259 53 L227 50 L234 42 Q208 25 178 38 Z" />
    ))}
  </g>
);

/* ---------- Data destruction ---------- */

const HardDrive = () => (
  <g>
    <rect y="-13" width="50" height="13" rx="2" fill="#26312c" />
    <path d="M3 -13 L8 -19 H48 L50 -13 Z" fill="#dfe5e1" />
    <ellipse cx="26" cy="-16" rx="11" ry="2.1" fill="#aab4ae" />
    <path d="M6 -6 H18" stroke="#6b7a72" strokeWidth="2" strokeLinecap="round" />
    <circle cx="44" cy="-6.5" r="1.8" fill="#aab4ae" />
  </g>
);

/** One drive leaning on the stack, label side out. */
const HddFace = () => (
  <g transform="rotate(-14)">
    <rect y="-48" width="34" height="48" rx="3" fill="#26312c" />
    <rect x="2" y="-46" width="30" height="44" rx="2.5" fill="#d5dbd7" />
    <circle cx="17" cy="-30" r="12" fill="#f2f5f3" stroke="#aab4ae" />
    <rect x="7" y="-36" width="20" height="12" rx="1.5" fill="#ffffff" stroke="#c6d2ca" strokeWidth="0.7" />
    <text x="17" y="-27" fontSize="8" fill={INK} {...text}>HDD</text>
  </g>
);

/** The degausser with a drive in its lit chamber and a status screen. */
const Machine = ({ label }: { label?: string[] }) => (
  <g>
    <path d="M22 -88 V-96 H42 V-88 M88 -88 V-96 H108 V-88" fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <rect y="-88" width="128" height="86" rx="6" fill="#c3ccc7" />
    <rect x="5" y="-88" width="78" height="86" rx="4" fill="#33413a" />
    <path d="M8 -2 H22 V0 H8 Z M106 -2 H120 V0 H106 Z" fill={INK} />
    <text x="44" y="-74" fontSize="8.6" fill="#ffffff" {...text}>Hard Disk</text>
    <text x="44" y="-64" fontSize="8.6" fill="#ffffff" {...text}>Degaussing</text>
    <rect x="13" y="-56" width="62" height="34" rx="4" fill="#0b2a12" stroke="#5fe04a" strokeWidth="2" />
    <rect x="17" y="-53" width="54" height="4" rx="2" fill="#a8ff8a" className="lpd-led" />
    <path d="M18 -48 H70 L62 -27 H26 Z" fill="#5fe04a" opacity="0.35" />
    <rect x="24" y="-36" width="40" height="7" rx="1.5" fill="#dfe5e1" />
    <rect x="16" y="-29" width="56" height="6" rx="1.5" fill="#aab4ae" />
    <rect x="88" y="-80" width="35" height="42" rx="3" fill={INK} />
    <rect x="91" y="-77" width="29" height="36" rx="1.5" fill="#23862f" />
    <circle cx="105.5" cy="-66" r="7" fill="none" stroke="#ffffff" strokeWidth="1.8" />
    <path d="M102 -66 L104.8 -63 L109.5 -69" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    {(label ?? ["Data", "Erased"]).map((t, i) => (
      <text key={t} x="105.5" y={-52 + i * 7.5} fontSize="7" fill="#ffffff" {...text}>{t}</text>
    ))}
    <circle cx="105.5" cy="-22" r="8" fill="#ffc83d" />
    <circle cx="105.5" cy="-22" r="5" fill="#d9363e" />
  </g>
);

const Tick = ({ r = 9 }: { r?: number }) => (
  <g>
    <circle r={r} fill="#2f9a2f" />
    <path d={`M${-r * 0.45} 0 L${-r * 0.08} ${r * 0.38} L${r * 0.48} ${-r * 0.36}`} fill="none" stroke="#ffffff" strokeWidth={r * 0.26} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const LockScreen = () => (
  <g>
    <rect x="8" y="-37" width="48" height="31" rx="1.5" fill="#0c4a2a" />
    <path d="M32 -35 L43 -31 V-22 C43 -14 38 -10 32 -8 C26 -10 21 -14 21 -22 V-31 Z" fill="#35b36a" stroke="#a8f0c4" strokeWidth="1.5" />
    <rect x="26.5" y="-23" width="11" height="8.5" rx="1.5" fill="#ffffff" />
    <path d="M28.5 -23 V-25.5 A3.5 3.5 0 0 1 35.5 -25.5 V-23" fill="none" stroke="#ffffff" strokeWidth="1.8" />
  </g>
);

/* ---------- Office demolition ---------- */

const Bin = () => (
  <g>
    <path d="M4 -48 H58 L53 0 H9 Z" fill="#2f9a2f" />
    <path d="M4 -48 H58 L57 -40 H5 Z" fill="#1f7a26" />
    <rect y="-54" width="62" height="8" rx="2.5" fill="#3fb53a" />
    <g transform="translate(31 -20) scale(0.62)">
      <RecycleMark fill="#ffffff" />
    </g>
  </g>
);

/** A crew member in hard hat, mask and hi-vis vest, facing right; `tool` goes in the hands at about 38,-52. */
const Worker = ({ tool }: { tool?: ReactNode }) => (
  <g>
    <path d="M12 -38 L6 -4 M22 -38 L30 -4" stroke="#2b3640" strokeWidth="10" strokeLinecap="round" />
    <path d="M1 -1.5 H11 M26 -1.5 H37" stroke="#4a3526" strokeWidth="5" strokeLinecap="round" />
    <path d="M8 -70 Q17 -76 26 -70 L28 -36 H7 Z" fill="#c9ee35" />
    <path d="M8 -52 H27 M7.5 -43 H27.5" stroke="#eef2ef" strokeWidth="3.4" />
    {tool}
    <path d="M22 -66 L31 -55 L40 -57" fill="none" stroke="#2b3640" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="41" cy="-57" r="3.6" fill="#5f8fa8" />
    <circle cx="19" cy="-80" r="8" fill="#a8714a" />
    <path d="M20 -80 H28 V-75 Q24 -72 20 -75 Z" fill="#f2f5f3" />
    <path d="M9 -82 A10 10 0 0 1 29 -82 L32 -81 V-79.5 H9 Z" fill="#ffc21f" />
  </g>
);

const Crowbar = () => <path d="M34 -44 L51 -72 Q53 -76 58 -74" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />;
const Panel = () => <path d="M34 -72 L62 -76 L64 -44 L36 -40 Z" fill="#f4efe4" stroke="#c9bfa9" strokeWidth="1.5" />;

/** A partition half torn down: jagged plasterboard, bare studs and a glass bay behind. */
const Wall = () => (
  <g>
    <rect x="-34" y="-108" width="34" height="108" fill="#cfe9e2" opacity="0.75" stroke="#5f6e66" strokeWidth="3" />
    <path d="M-26 -30 L-10 -88 M-18 -14 L-6 -58" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
    <path d="M0 -108 H34 L28 -96 L37 -84 L29 -70 L38 -56 L30 -40 L37 -24 L31 -10 L35 0 H0 Z" fill="#fbfaf6" stroke="#cfc8b8" strokeWidth="1.5" />
    <path d="M28 -96 L37 -84 L29 -70 L38 -56 L30 -40" fill="none" stroke="#b9875a" strokeWidth="2.6" strokeLinejoin="round" />
    <path d="M48 0 V-108 M66 0 V-108 M34 -106 H92 M40 -58 H66" stroke="#93a09a" strokeWidth="4" />
  </g>
);

const Rubble = () => (
  <g>
    <path d="M0 0 L7 -9 L18 -7 L24 -14 L36 -9 L44 -12 L56 -4 L60 0 Z" fill="#e8e2d3" stroke="#c9bfa9" />
    <path d="M10 0 L22 -7 L30 0 Z M36 0 L46 -8 L52 0 Z" fill="#c9a57c" />
    <path d="M2 -6 L58 -17 M14 -13 L62 -5" stroke="#8d9891" strokeWidth="3.2" strokeLinecap="round" />
  </g>
);

/* ---------- The scenes ---------- */

const sellScene = (
  <>
    <At x={4} s={0.98}><Switches n={4} /></At>
    <At x={92} s={1.1}><Tower /></At>
    <At x={20} y={114} s={1.16}><Monitor /></At>
    <At x={128}><Printer /></At>
    <At x={62} y={120} s={1.05}><Laptop /></At>
    <Cycle />
    <At x={259} s={0.94}><Wallet /></At>
  </>
);

const corporateDevices = (
  <>
    <At x={108} s={1.03}><Rack /></At>
    <At x={90} s={1.05}><Tower /></At>
    <At x={18} y={112} s={1.14}><Monitor /></At>
    <At x={3} s={0.95}><Switches n={4} /></At>
    <At x={128} s={0.95}><Printer /></At>
    <At x={50} y={120} s={1.02}><Laptop /></At>
  </>
);

const chip = (y: number, icon: ReactNode, label: string) => (
  <g key={label} transform={`translate(280 ${y})`}>
    <circle r="9.5" fill="#ffffff" stroke="#7cc35d" strokeWidth="1.5" />
    {icon}
    <text x="14" y="3.2" fontSize="9" fill="#0a3d1c" {...text} textAnchor="start">{label}</text>
  </g>
);
const line = { fill: "none", stroke: "#0a5c1f", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const scenes: Record<string, { label: string; art: ReactNode }> = {
  sell: {
    label: "Illustration: old monitors, a laptop, a computer, a printer and network equipment, with green arrows circling to a green rupee wallet and gold coins",
    art: sellScene,
  },
  corporateChennai: {
    label: "Illustration: an office monitor, laptop, server rack, network switches and a printer, with green arrows circling a recycling symbol to a rupee wallet and gold coins",
    art: (
      <>
        {corporateDevices}
        <Cycle />
        <circle cx="221" cy="68" r="16" fill="#ffffff" stroke="#bfe0ad" strokeWidth="2" />
        <g transform="translate(221 70) scale(0.52)"><RecycleMark /></g>
        <At x={259} s={0.94}><Wallet /></At>
      </>
    ),
  },
  corporateTamilnadu: {
    label: "Illustration: an office monitor, laptop, server rack, network switches and a printer going to a large green recycling symbol, beside the words bulk pickup, secure and eco-safe",
    art: (
      <>
        {corporateDevices}
        <path d="M172 26 Q196 8 216 22 L221 14 L229 38 L205 37 L210 30 Q194 20 172 26 Z" fill="url(#hs-arrow)" />
        <circle cx="222" cy="78" r="37" fill="#ffffff" stroke="#bfe0ad" strokeWidth="3" />
        <g className="lpd-pulse"><g transform="translate(222 82) scale(1.24)"><RecycleMark /></g></g>
        {chip(34, <path d="M-5.5 -3.5 H1.5 V3 H-5.5 Z M1.5 -1 H4 L5.5 1 V3 H1.5" {...line} />, "Bulk Pickup")}
        {chip(66, <path d="M0 -5.5 L4.5 -3.8 V0 C4.5 3 2.5 4.8 0 5.7 C-2.5 4.8 -4.5 3 -4.5 0 V-3.8 Z M-2 0 L-0.5 1.5 L2 -1.5" {...line} />, "Secure")}
        {chip(98, <path d="M-4.5 4.5 C-5.5 -3 0 -5 5 -5 C5 1 2 5 -3 3 M-4.5 4.5 L1.5 -1.5" {...line} />, "Eco-Safe")}
      </>
    ),
  },
  degaussingChennai: {
    label: "Illustration: a stack of hard drives beside a degaussing machine with a drive in its lit chamber, and a sign reading data permanently destroyed",
    art: (
      <>
        <At x={8} s={1.12}><HardDrive /></At>
        <At x={13} y={97} s={1.12}><HardDrive /></At>
        <At x={8} y={76} s={1.12}><HardDrive /></At>
        <At x={72} s={1.05}><HddFace /></At>
        <At x={122} s={1.08}><Machine label={["Data", "Erased"]} /></At>
        <g className="lpd-float">
          <rect x="268" y="32" width="84" height="84" rx="8" fill="#ffffff" stroke="#7cc35d" strokeWidth="2.5" />
          <g transform="translate(310 51)"><Tick r={12} /></g>
          <text x="310" y="77" fontSize="11" fill="#0a3d1c" {...text}>Data</text>
          <text x="310" y="90" fontSize="11" fill="#0a3d1c" {...text}>Permanently</text>
          <text x="310" y="103" fontSize="11" fill="#0a3d1c" {...text}>Destroyed</text>
        </g>
      </>
    ),
  },
  degaussingTamilnadu: {
    label: "Illustration: a laptop showing a lock shield and a stack of hard drives, a degaussing machine with a Data Erased screen, and a certificate of data destruction",
    art: (
      <>
        <At x={6} y={92} s={1.5}><Laptop screen={<LockScreen />} /></At>
        <At x={4}><HardDrive /></At>
        <At x={8} y={100}><HardDrive /></At>
        <At x={66} s={0.98}><HddFace /></At>
        <At x={122} s={1.08}><Machine /></At>
        <g className="lpd-float">
          <rect x="258" y="40" width="96" height="74" rx="4" fill="#ffffff" stroke="#2f9a2f" strokeWidth="4.5" />
          <text x="306" y="58" fontSize="9.5" fill="#0a3d1c" {...text}>Certificate of</text>
          <text x="306" y="69.5" fontSize="9.5" fill="#0a3d1c" {...text}>Data Destruction</text>
          <path d="M268 81 H304 M268 88 H304 M268 95 H294 M268 103 H284" stroke="#b7c1bb" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M320 94 L316 109 L323 105 L327 110 L330 105 L337 109 L333 94 Z" fill="#0a5c1f" />
          <g transform="translate(326.5 89)"><Tick r={10.5} /></g>
        </g>
      </>
    ),
  },
  demolitionChennai: {
    label: "Illustration: a pile of old computers beside a green recycling bin, and two workers in hard hats tearing down an office wall",
    art: (
      <>
        <At x={2} y={118} s={0.95}><Tower /></At>
        <At x={26} y={84} s={0.82}><Monitor /></At>
        <At x={98} y={72} s={0.72}><Monitor /></At>
        <At x={8} y={116} s={0.98}><Monitor /></At>
        <At x={92} s={1.12}><Bin /></At>
        <At x={56} y={120} s={0.82}><Laptop /></At>
        <At x={228}><Wall /></At>
        <At x={294}><Rubble /></At>
        <At x={308} y={116} s={0.78}><Worker tool={<Panel />} /></At>
        <At x={186} s={1.14}><Worker tool={<Crowbar />} /></At>
      </>
    ),
  },
  demolitionTamilnadu: {
    label: "Illustration: a crew in hard hats taking down office partitions and ceiling panels, with old computers, network switches, cables and metal framing on the floor",
    art: (
      <>
        <path d="M150 7 H356 M176 7 V16 M226 7 V16 M340 7 V16" stroke="#93a09a" strokeWidth="4" />
        <path d="M182 12 H220 V17 H182 Z" fill="#ffffff" stroke="#c9bfa9" />
        <path d="M288 12 L326 22 L325 27 L287 17 Z" fill="#ffffff" stroke="#c9bfa9" />
        <At x={216} s={0.96}><Wall /></At>
        <At x={2} s={0.98}><Tower /></At>
        <At x={22} y={116} s={1.14}><Monitor /></At>
        <At x={78} s={1.05}><Switches n={4} /></At>
        <At x={56} y={121} s={0.86}><Laptop /></At>
        <path d="M108 116 q8 -12 18 -3 t16 0 q8 -8 12 2" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M112 119 q12 -8 22 -1 t18 -1" fill="none" stroke="#3d9f25" strokeWidth="2.6" strokeLinecap="round" />
        <At x={290}><Rubble /></At>
        <At x={292} y={116} s={0.94}><Worker tool={<Panel />} /></At>
        <At x={160} s={1.12}><Worker tool={<Crowbar />} /></At>
      </>
    ),
  },
};

/** The scene for an ad page, from its region and address (…/hard-disk-degaussing-service). */
function sceneFor(region: string, slug: string) {
  const topic = /demolition/.test(slug) ? "demolition" : /degauss/.test(slug) ? "degaussing" : /corporate/.test(slug) ? "corporate" : null;
  return topic ? scenes[`${topic}${region === "tamilnadu" ? "Tamilnadu" : "Chennai"}`] : scenes.sell;
}

export function HeroScene({ region, slug, className = "" }: { region: string; slug: string; className?: string }) {
  const { label, art } = sceneFor(region, slug);
  return (
    <svg
      viewBox="0 0 360 132"
      role="img"
      aria-label={label}
      className={`h-auto rounded-2xl bg-[linear-gradient(115deg,#ffffff_0%,#eef8e8_55%,#d3efc3_100%)] sm:rounded-[1.75rem] ${className}`}
    >
      <defs>
        <linearGradient id="hs-arrow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fd94a" />
          <stop offset="1" stopColor="#2f9a2f" />
        </linearGradient>
      </defs>
      <ellipse cx="180" cy="119" rx="174" ry="8" fill="#0a5c1f" opacity="0.12" />
      {art}
    </svg>
  );
}
