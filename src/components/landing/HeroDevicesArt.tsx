import type { CSSProperties } from "react";

/**
 * Ad page hero art: office devices drawn with light 3D shading (monitor,
 * laptop, phone, PC tower, UPS battery, hard drive) that float around the
 * centred headline. Desktop scatters them around the words (HeroDevicesScatter);
 * phones and tablets show them in one row under the intro (HeroDevicesRow).
 * The bobbing motion (globals.css "lpd-float") stops for reduced motion.
 */

/** p: prefix for gradient ids, so the desktop and phone copies don't share them. */
type Art = { className?: string; p?: string };

function Monitor({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 0 220 190" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${p}dv-mon-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4cb85a" />
          <stop offset="1" stopColor="#16692c" />
        </linearGradient>
        <linearGradient id={`${p}dv-silver`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1f4f2" />
          <stop offset="1" stopColor="#a9b3ad" />
        </linearGradient>
      </defs>
      <path d="M100 128 L118 127 L123 168 L104 169 Z" fill={`url(#${p}dv-silver)`} />
      <ellipse cx="114" cy="172" rx="44" ry="11" fill="#b9c2bc" />
      <ellipse cx="114" cy="169" rx="40" ry="9" fill={`url(#${p}dv-silver)`} />
      <path d="M200 8 L209 14 L215 130 L206 134 Z" fill="#0c1712" />
      <path d="M16 22 L200 8 L206 134 L10 140 Z" fill="#1a2620" />
      <path d="M25 30 L192 17 L197 125 L19 131 Z" fill={`url(#${p}dv-mon-screen)`} />
      <path d="M25 30 L120 23 L60 129 L19 131 Z" fill="#ffffff" opacity="0.12" />
      <path d="M38 44 L104 39 L106 76 L39 80 Z" fill="#ffffff" opacity="0.18" />
      <circle cx="160" cy="58" r="14" fill="#8fe09b" opacity="0.6" />
      <path d="M40 104 L178 96 L178 101 L40 109 Z" fill="#ffffff" opacity="0.25" />
      <circle cx="198" cy="128" r="2.2" fill="#6be07c" />
    </svg>
  );
}

function Laptop({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 0 250 190" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${p}dv-lap-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#56c063" />
          <stop offset="1" stopColor="#17702f" />
        </linearGradient>
        <linearGradient id={`${p}dv-lap-deck`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef1ef" />
          <stop offset="1" stopColor="#b8c1bb" />
        </linearGradient>
      </defs>
      <path d="M38 18 L192 6 L206 114 L54 128 Z" fill="#c9d0cb" />
      <path d="M43 22 L188 11 L200 110 L58 123 Z" fill="#232a26" />
      <path d="M51 30 L182 19 L193 103 L64 115 Z" fill={`url(#${p}dv-lap-screen)`} />
      <path d="M51 30 L118 24 L76 114 L64 115 Z" fill="#ffffff" opacity="0.13" />
      <path d="M70 46 L130 41 L133 72 L73 76 Z" fill="#ffffff" opacity="0.2" />
      <path d="M54 128 L206 114 L242 152 L72 176 Z" fill={`url(#${p}dv-lap-deck)`} />
      <path d="M72 176 L242 152 L242 159 L72 184 Z" fill="#8d9891" />
      <path d="M74 133 L198 121 L220 145 L92 160 Z" fill="#59625d" opacity="0.55" />
      <g stroke="#eef1ef" strokeWidth="1" opacity="0.35">
        <path d="M80 140 L205 128" />
        <path d="M85 147 L211 134" />
        <path d="M90 153 L216 140" />
      </g>
      <path d="M130 162 L170 157 L176 166 L136 171 Z" fill="#a7b1ab" />
    </svg>
  );
}

function Phone({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 0 90 170" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${p}dv-ph-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5fcb6c" />
          <stop offset="1" stopColor="#15672b" />
        </linearGradient>
      </defs>
      <rect x="9" y="6" width="74" height="158" rx="16" fill="#0d1712" />
      <rect x="4" y="4" width="74" height="158" rx="16" fill="#25312b" />
      <rect x="9" y="10" width="64" height="146" rx="12" fill={`url(#${p}dv-ph-screen)`} />
      <path d="M9 22 Q9 10 21 10 L50 10 L9 120 Z" fill="#ffffff" opacity="0.12" />
      <rect x="31" y="15" width="20" height="5" rx="2.5" fill="#0d1712" />
      <g fill="#ffffff" opacity="0.55">
        <rect x="17" y="36" width="20" height="20" rx="5" />
        <rect x="45" y="36" width="20" height="20" rx="5" />
        <rect x="17" y="64" width="20" height="20" rx="5" />
        <rect x="45" y="64" width="20" height="20" rx="5" />
      </g>
      <rect x="28" y="144" width="26" height="3.5" rx="1.75" fill="#ffffff" opacity="0.7" />
    </svg>
  );
}

function Tower({ className }: Art) {
  return (
    <svg viewBox="0 0 150 180" className={className} aria-hidden="true">
      <path d="M18 40 L66 12 L136 32 L88 60 Z" fill="#43514a" />
      <path d="M18 40 L88 60 L88 172 L18 150 Z" fill="#1c2621" />
      <path d="M88 60 L136 32 L136 142 L88 172 Z" fill="#2b3832" />
      <path d="M93 66 L131 43 L131 138 L93 163 Z" fill="#33453c" opacity="0.9" />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(112 ${78 + i * 38}) skewY(-30)`}>
          <ellipse rx="13" ry="14" fill="#1a2420" stroke="#4fd06a" strokeWidth="3" />
          <ellipse rx="5" ry="5.5" fill="#4fd06a" opacity="0.8" />
        </g>
      ))}
      <path d="M28 58 L78 72" stroke="#4fd06a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="84" r="4" fill="#4fd06a" />
      <path d="M30 100 L76 113 M30 110 L76 123" stroke="#33413a" strokeWidth="3" />
    </svg>
  );
}

function Battery({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${p}dv-bat-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#62cc5c" />
          <stop offset="1" stopColor="#2f9a2f" />
        </linearGradient>
      </defs>
      <path d="M14 56 L104 24 L188 50 L98 84 Z" fill={`url(#${p}dv-bat-top)`} />
      <path d="M14 56 L98 84 L98 146 L14 116 Z" fill="#f6f8f7" />
      <path d="M98 84 L188 50 L188 110 L98 146 Z" fill="#d9e0dc" />
      <path d="M14 56 L98 84 L98 92 L14 64 Z" fill="#2f9a2f" />
      <path d="M98 84 L188 50 L188 58 L98 92 Z" fill="#227a24" />
      <g transform="translate(58 48)">
        <ellipse rx="9" ry="4.5" fill="#b4262c" />
        <rect x="-9" y="-9" width="18" height="9" fill="#d9363e" />
        <ellipse cy="-9" rx="9" ry="4.5" fill="#ef5a61" />
      </g>
      <g transform="translate(140 48)">
        <ellipse rx="9" ry="4.5" fill="#1d2622" />
        <rect x="-9" y="-9" width="18" height="9" fill="#2c3833" />
        <ellipse cy="-9" rx="9" ry="4.5" fill="#46554d" />
      </g>
      <path d="M26 82 L88 104 L88 130 L26 108 Z" fill="#1d2622" />
      <path d="M62 96 L52 112 L60 114 L55 126 L70 108 L62 106 Z" fill="#62cc5c" />
      <path d="M108 100 L176 74 L176 82 L108 108 Z" fill="#bcc5c0" />
      <path d="M108 114 L176 88 L176 96 L108 122 Z" fill="#bcc5c0" />
    </svg>
  );
}

function Drive({ className }: Art) {
  return (
    <svg viewBox="0 0 170 120" className={className} aria-hidden="true">
      <path d="M8 52 L92 20 L162 46 L78 80 Z" fill="#dce2de" />
      <path d="M8 52 L78 80 L78 96 L8 68 Z" fill="#aab4ae" />
      <path d="M78 80 L162 46 L162 62 L78 96 Z" fill="#c2cbc5" />
      <ellipse cx="84" cy="50" rx="34" ry="17" fill="#f5f8f6" stroke="#b1bcb5" strokeWidth="1.5" />
      <ellipse cx="84" cy="50" rx="8" ry="4" fill="#9aa69f" />
      <path d="M134 40 L96 52" stroke="#56645c" strokeWidth="6" strokeLinecap="round" />
      <circle cx="134" cy="40" r="7" fill="#56645c" />
      <path d="M30 60 L64 73" stroke="#3d9f25" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Green speed lines drawn behind a device, as if it's flying in. */
function Streaks({ className, flip = false }: Art & { flip?: boolean }) {
  return (
    <svg viewBox="0 0 160 70" className={className} aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <g fill="none" stroke="#6cc46a" strokeLinecap="round" opacity="0.6">
        <path d="M4 14 C50 6 100 10 156 26" strokeWidth="3" />
        <path d="M14 36 C60 30 104 34 150 44" strokeWidth="2.5" />
        <path d="M30 58 C70 54 110 56 144 62" strokeWidth="2" />
      </g>
    </svg>
  );
}

const shadow = "drop-shadow-[0_22px_22px_rgba(1,52,28,0.22)]";
const bob = (delay: number, rotate: number): CSSProperties => ({ animationDelay: `${delay}s`, rotate: `${rotate}deg` });

/** Desktop: devices scattered left and right of the centred words. */
export function HeroDevicesScatter() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-lg:hidden">
      <Streaks className="absolute top-[13%] left-0 w-[9vw] max-w-[9rem]" />
      <div className="lpd-float absolute top-[9%] left-[4%] w-[clamp(9rem,15vw,15.5rem)]" style={bob(0, -8)}>
        <Laptop p="s" className={`w-full ${shadow}`} />
      </div>
      <div className="lpd-float absolute top-[44%] left-[17%] w-[clamp(3.4rem,4.6vw,4.8rem)]" style={bob(1.2, -22)}>
        <Phone p="s" className={`w-full ${shadow}`} />
      </div>
      <div className="lpd-float absolute bottom-[9%] left-[6%] w-[clamp(8rem,12vw,12.5rem)]" style={bob(0.7, 6)}>
        <Battery p="s" className={`w-full ${shadow}`} />
      </div>

      <Streaks flip className="absolute top-[24%] right-0 w-[9vw] max-w-[9rem]" />
      <div className="lpd-float absolute top-[7%] right-[4%] w-[clamp(9rem,15vw,15rem)]" style={bob(0.4, 7)}>
        <Monitor p="s" className={`w-full ${shadow}`} />
      </div>
      <div className="lpd-float absolute top-[45%] right-[7%] w-[clamp(5rem,8vw,8.5rem)]" style={bob(1.6, -5)}>
        <Tower p="s" className={`w-full ${shadow}`} />
      </div>
      <div className="lpd-float absolute right-[15%] bottom-[10%] w-[clamp(6.5rem,10vw,10.5rem)]" style={bob(0.9, 9)}>
        <Drive p="s" className={`w-full ${shadow}`} />
      </div>
    </div>
  );
}

/**
 * Phones and tablets, part 1: three devices spread across the gap under the
 * intro at different heights and angles.
 */
export function HeroDevicesRow({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="relative mx-auto mt-2 h-[5.2rem] min-[360px]:h-[5.6rem] w-full max-w-[26rem] sm:mt-5 sm:h-[8.5rem] sm:max-w-[36rem] lg:hidden">
      <div className="lpd-float absolute -top-[6%] left-[1%] w-[30%]" style={bob(0, -16)}>
        <Laptop p="r" className={`w-full ${shadow}`} />
      </div>
      <div className="lpd-float absolute top-[30%] left-[43%] w-[12%]" style={bob(1.6, -14)}>
        <Tower p="r" className={`w-full ${shadow}`} />
      </div>
      <div className="lpd-float absolute -top-[8%] right-[1%] w-[29%]" style={bob(0.4, 12)}>
        <Monitor p="r" className={`w-full ${shadow}`} />
      </div>
    </div>
  );
}

/** Phones and tablets, part 2: devices peeking in from the screen edges beside the headline and intro. */
export function HeroDevicesEdges() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 lg:hidden">
      <div className="lpd-float absolute top-[0.8rem] -left-[1.2rem] w-[3.1rem] opacity-90 sm:top-[3rem] sm:left-[2%] sm:w-[5rem]" style={bob(0.9, 24)}>
        <Phone p="e" className={`w-full ${shadow}`} />
      </div>
      <div className="lpd-float absolute top-[1.4rem] -right-[1.9rem] w-[4.8rem] opacity-90 sm:top-[3rem] sm:right-[2%] sm:w-[7rem]" style={bob(0.7, -12)}>
        <Battery p="e" className={`w-full ${shadow}`} />
      </div>
      <div className="lpd-float absolute top-[12.4rem] -left-[2rem] w-[4.8rem] opacity-90 sm:top-[8rem] sm:left-[2%] sm:w-[7rem]" style={bob(1.4, 18)}>
        <Drive p="e" className={`w-full ${shadow}`} />
      </div>
    </div>
  );
}
