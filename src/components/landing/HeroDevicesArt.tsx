import type { CSSProperties, ReactElement } from "react";

import type { HeroArt } from "@/lib/landing-pages";

/**
 * Ad page hero art: objects drawn with light 3D shading that float around the
 * centred headline, one set per service (sets, below): office IT for
 * corporate e-waste, drives and a degausser for degaussing, furniture and
 * fit-out for office demolition. Desktop scatters six around the words
 * (HeroDevicesScatter); phones and tablets spread three under the intro
 * (HeroDevicesRow) and three at the screen edges (HeroDevicesEdges).
 * The bobbing motion (globals.css "lpd-float") stops for reduced motion.
 */

/** p: prefix for gradient ids, so the desktop and phone copies don't share them. */
type Art = { className?: string; p?: string };

function Monitor({ className, p = "a", erased = false }: Art & { erased?: boolean }) {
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
      {erased ? (
        <>
          <path d="M108 38 L134 48 V68 C134 85 122 95 108 101 C94 95 82 85 82 68 V48 Z" fill="#8fe09b" />
          <path d="M96 69 L105 78 L121 60" fill="none" stroke="#0b3a1f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <path d="M38 44 L104 39 L106 76 L39 80 Z" fill="#ffffff" opacity="0.18" />
          <circle cx="160" cy="58" r="14" fill="#8fe09b" opacity="0.6" />
        </>
      )}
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

/* ---------- Shared fills for the newer drawings ---------- */

function Fills({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}g-scr`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#56c063" />
        <stop offset="1" stopColor="#15672b" />
      </linearGradient>
      <linearGradient id={`${p}g-sil`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f2f5f3" />
        <stop offset="1" stopColor="#a7b1ab" />
      </linearGradient>
      <linearGradient id={`${p}g-wood`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ecd0a2" />
        <stop offset="1" stopColor="#c99c60" />
      </linearGradient>
      <linearGradient id={`${p}g-grn`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#62cc5c" />
        <stop offset="1" stopColor="#2f9a2f" />
      </linearGradient>
    </defs>
  );
}
const u = (p: string, id: string) => `url(#${p}${id})`;

/* ---------- Degaussing set ---------- */

function Degausser({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 0 240 175" className={className} aria-hidden="true">
      <Fills p={p} />
      <path d="M14 64 L130 26 L226 56 L110 96 Z" fill="#4a5a52" />
      <path d="M14 64 L110 96 L110 162 L14 130 Z" fill="#1f2925" />
      <path d="M110 96 L226 56 L226 122 L110 162 Z" fill="#2c3a33" />
      <path d="M64 60 L150 31 L164 36 L78 65 Z" fill="#0b120f" />
      <path d="M92 52 L140 36 L146 6 L98 22 Z" fill={u(p, "g-sil")} />
      <path d="M140 36 L148 39 L154 9 L146 6 Z" fill="#8d9891" />
      <path d="M104 34 L132 25 L134 15 L106 24 Z" fill="#3d9f25" opacity="0.85" />
      <path d="M26 82 L70 96 L70 116 L26 102 Z" fill={u(p, "g-scr")} />
      <path d="M32 92 L60 101" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <circle cx="86" cy="110" r="4.5" fill="#4fd06a" />
      <circle cx="98" cy="114" r="4.5" fill="#e8ece9" />
      <path d="M26 122 L98 146 L98 151 L26 127 Z" fill="#4fd06a" opacity="0.7" />
      <g fill="none" stroke="#4fd06a" strokeWidth="3" strokeLinecap="round" opacity="0.85">
        <path d="M134 112 Q164 80 196 92" />
        <path d="M140 130 Q172 98 206 108" />
        <path d="M150 146 Q178 118 212 124" />
      </g>
    </svg>
  );
}

function Ssd({ className }: Art) {
  return (
    <svg viewBox="0 0 64 182" className={className} aria-hidden="true">
      <rect x="8" y="4" width="48" height="152" rx="4" fill="#1d6b36" />
      <rect x="8" y="4" width="12" height="152" rx="4" fill="#ffffff" opacity="0.08" />
      <circle cx="32" cy="10" r="4.5" fill="#e8ece9" />
      <rect x="14" y="22" width="36" height="36" rx="3" fill="#16211b" />
      <rect x="14" y="66" width="36" height="36" rx="3" fill="#16211b" />
      <rect x="16" y="112" width="32" height="24" rx="2" fill="#24312b" />
      <circle cx="21" cy="29" r="2" fill="#6be07c" />
      <rect x="12" y="150" width="40" height="28" rx="2" fill="#e2b13c" />
      <g stroke="#b88a1e" strokeWidth="2">
        {[18, 24, 30, 36, 42, 48].map((x) => (
          <path key={x} d={`M${x} 156 V174`} />
        ))}
      </g>
    </svg>
  );
}

function Tape({ className }: Art) {
  return (
    <svg viewBox="0 0 180 120" className={className} aria-hidden="true">
      <path d="M10 50 L94 20 L168 44 L84 76 Z" fill="#33433b" />
      <path d="M10 50 L84 76 L84 98 L10 72 Z" fill="#1c2621" />
      <path d="M84 76 L168 44 L168 66 L84 98 Z" fill="#26332d" />
      <path d="M34 50 L90 30 L116 38 L60 58 Z" fill="#f4f6f5" />
      <g stroke="#9aa69f" strokeWidth="2.5" strokeLinecap="round">
        <path d="M48 50 L88 36" />
        <path d="M56 53 L98 38" />
      </g>
      <ellipse cx="130" cy="48" rx="16" ry="7" fill="#0d1410" />
      <ellipse cx="130" cy="48" rx="8" ry="3.5" fill="#4fd06a" />
      <path d="M14 56 L30 61 L30 69 L14 64 Z" fill="#4fd06a" />
    </svg>
  );
}

function Magnet({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 -16 130 166" className={className} aria-hidden="true">
      <Fills p={p} />
      <g fill="none" stroke="#4fd06a" strokeWidth="3" strokeLinecap="round" opacity="0.85">
        <path d="M30 12 Q65 -10 100 12" />
        <path d="M18 4 Q65 -26 112 4" />
      </g>
      <path d="M30 40 V84 A35 35 0 0 0 100 84 V40" fill="none" stroke="#b4262c" strokeWidth="30" />
      <path d="M30 40 V84 A35 35 0 0 0 100 84 V40" fill="none" stroke="#d9363e" strokeWidth="22" />
      <path d="M24 44 V84 A41 41 0 0 0 46 120" fill="none" stroke="#ef6a70" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <rect x="14" y="20" width="32" height="24" rx="3" fill={u(p, "g-sil")} />
      <rect x="84" y="20" width="32" height="24" rx="3" fill={u(p, "g-sil")} />
    </svg>
  );
}

function MonitorErased(props: Art) {
  return <Monitor {...props} erased />;
}

/* ---------- Office demolition set ---------- */

function Desk({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 0 250 192" className={className} aria-hidden="true">
      <Fills p={p} />
      <g stroke="#33413a" strokeWidth="7" strokeLinecap="round">
        <path d="M20 108 V172" />
        <path d="M104 138 V186" />
        <path d="M232 104 V160" />
      </g>
      <path d="M10 100 L140 68 L240 96 L110 130 Z" fill={u(p, "g-wood")} />
      <path d="M10 100 L110 130 L110 139 L10 109 Z" fill="#b48a52" />
      <path d="M110 130 L240 96 L240 105 L110 139 Z" fill="#9c7646" />
      <path d="M130 76 L138 75 L140 92 L132 93 Z" fill={u(p, "g-sil")} />
      <ellipse cx="136" cy="94" rx="15" ry="4.5" fill="#a7b1ab" />
      <path d="M96 30 L168 18 L171 70 L99 80 Z" fill="#1a2620" />
      <path d="M101 35 L164 24 L166 65 L104 74 Z" fill={u(p, "g-scr")} />
      <path d="M101 35 L130 30 L108 73 L104 74 Z" fill="#ffffff" opacity="0.12" />
      <path d="M66 104 L126 90 L140 95 L80 110 Z" fill="#eef1ef" stroke="#c6d2ca" />
      <path d="M196 86 L212 82 L210 98 L198 101 Z" fill="#f4f6f5" />
      <ellipse cx="200" cy="74" rx="6" ry="11" fill="#3d9f25" transform="rotate(-20 200 74)" />
      <ellipse cx="210" cy="72" rx="6" ry="11" fill="#62cc5c" transform="rotate(22 210 72)" />
    </svg>
  );
}

function Hammer({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 0 84 190" className={className} aria-hidden="true">
      <Fills p={p} />
      <rect x="33" y="30" width="14" height="150" rx="7" fill="#c99a5e" />
      <rect x="31" y="124" width="18" height="60" rx="8" fill={u(p, "g-grn")} />
      <path d="M58 12 Q74 8 78 0 L82 4 Q80 22 60 32 Z" fill="#8d9891" />
      <rect x="6" y="8" width="56" height="26" rx="6" fill={u(p, "g-sil")} />
      <rect x="6" y="8" width="12" height="26" rx="5" fill="#dfe5e1" />
    </svg>
  );
}

function Boxes({ className }: Art) {
  return (
    <svg viewBox="0 0 172 168" className={className} aria-hidden="true">
      <path d="M10 84 L84 58 L160 82 L86 108 Z" fill="#e9c48d" />
      <path d="M10 84 L86 108 L86 160 L10 136 Z" fill="#d6aa6a" />
      <path d="M86 108 L160 82 L160 134 L86 160 Z" fill="#c19152" />
      <path d="M47 71 L123 95" stroke="#f6e2bd" strokeWidth="7" />
      <path d="M40 52 L92 34 L146 51 L94 70 Z" fill="#efd2a2" />
      <path d="M40 52 L94 70 L94 98 L40 80 Z" fill="#d6aa6a" />
      <path d="M94 70 L146 51 L146 79 L94 98 Z" fill="#c19152" />
      <path d="M66 43 L120 60" stroke="#f6e2bd" strokeWidth="6" />
      <path d="M50 64 L80 74 L80 86 L50 76 Z" fill="#ffffff" />
      <circle cx="65" cy="75" r="4" fill="#3d9f25" />
      <path d="M22 108 L62 121" stroke="#b8864a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Partition({ className }: Art) {
  return (
    <svg viewBox="0 0 240 190" className={className} aria-hidden="true">
      <g fill="#d7efe0" fillOpacity="0.6" stroke="#5f6e66" strokeWidth="5" strokeLinejoin="round">
        <path d="M14 44 L112 76 L112 178 L14 146 Z" />
        <path d="M112 76 L226 36 L226 138 L112 178 Z" />
      </g>
      <g stroke="#5f6e66" strokeWidth="3">
        <path d="M63 60 V162" />
        <path d="M169 56 V158" />
      </g>
      <path d="M14 96 L112 128 L112 140 L14 108 Z" fill="#7cc35d" opacity="0.6" />
      <path d="M112 128 L226 88 L226 100 L112 140 Z" fill="#7cc35d" opacity="0.6" />
      <g stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7">
        <path d="M26 132 L50 74" />
        <path d="M126 152 L150 98" />
        <path d="M182 130 L206 76" />
      </g>
      <path d="M190 98 V118" stroke="#3a4741" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Chair({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 0 130 200" className={className} aria-hidden="true">
      <Fills p={p} />
      <path d="M32 14 Q65 2 98 14 L92 86 Q65 96 38 86 Z" fill="#24443a" />
      <path d="M44 24 Q65 16 86 24 L82 76 Q65 82 48 76 Z" fill="none" stroke="#4fd06a" strokeWidth="2" opacity="0.7" />
      <rect x="60" y="88" width="10" height="18" fill="#5b6f63" />
      <g fill="none" stroke="#3a4741" strokeWidth="6" strokeLinecap="round">
        <path d="M22 106 Q18 92 30 88 L38 88" />
        <path d="M108 106 Q112 92 100 88 L92 88" />
      </g>
      <ellipse cx="65" cy="116" rx="48" ry="17" fill="#1c2621" />
      <ellipse cx="65" cy="111" rx="46" ry="15" fill="#33463d" />
      <rect x="61" y="126" width="8" height="30" fill={u(p, "g-sil")} />
      <g stroke="#2b3832" strokeWidth="7" strokeLinecap="round">
        <path d="M65 158 L20 172" />
        <path d="M65 158 L110 172" />
        <path d="M65 158 L40 186" />
        <path d="M65 158 L92 186" />
      </g>
      <g fill="#1a2620">
        <circle cx="20" cy="176" r="6" />
        <circle cx="110" cy="176" r="6" />
        <circle cx="40" cy="190" r="6" />
        <circle cx="92" cy="190" r="6" />
      </g>
    </svg>
  );
}

function Copier({ className, p = "a" }: Art) {
  return (
    <svg viewBox="0 0 190 170" className={className} aria-hidden="true">
      <Fills p={p} />
      <path d="M14 56 L100 28 L176 52 L90 82 Z" fill="#eef2ef" />
      <path d="M14 56 L90 82 L90 160 L14 134 Z" fill="#f7f9f8" />
      <path d="M90 82 L176 52 L176 130 L90 160 Z" fill="#d9e0dc" />
      <path d="M26 54 L100 31 L162 51 L90 74 Z" fill="#dfe5e1" stroke="#c6d2ca" />
      <path d="M14 70 L90 96 L90 101 L14 75 Z" fill="#3d9f25" />
      <g stroke="#c6d2ca" strokeWidth="3" strokeLinecap="round">
        <path d="M22 106 L82 126" />
        <path d="M22 122 L82 142" />
      </g>
      <path d="M104 86 L150 70 L150 82 L104 98 Z" fill={u(p, "g-scr")} />
      <path d="M118 116 L160 101 L166 107 L124 122 Z" fill="#ffffff" stroke="#c6d2ca" />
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

/**
 * Six objects per service, one per position: A top-left (large), B left
 * (small, upright), C bottom-left, D top-right (large), E right (upright),
 * F bottom-right. s scales an object within its position.
 */
type Dev = { D: (a: Art) => ReactElement; s?: number };
type Slot = "A" | "B" | "C" | "D" | "E" | "F";
const sets: Record<HeroArt, Record<Slot, Dev>> = {
  devices: { A: { D: Laptop }, B: { D: Phone }, C: { D: Battery }, D: { D: Monitor }, E: { D: Tower }, F: { D: Drive } },
  degaussing: {
    A: { D: Degausser },
    B: { D: Ssd, s: 0.8 },
    C: { D: Tape },
    D: { D: MonitorErased },
    E: { D: Magnet, s: 0.9 },
    F: { D: Drive },
  },
  demolition: {
    A: { D: Desk },
    B: { D: Hammer, s: 0.85 },
    C: { D: Boxes, s: 0.9 },
    D: { D: Partition },
    E: { D: Chair, s: 0.82 },
    F: { D: Copier },
  },
};

/** One floating object; its position class sets --w, the width of that spot. */
function Place({ dev, p, className, delay, rotate }: { dev: Dev; p: string; className: string; delay: number; rotate: number }) {
  const { D, s = 1 } = dev;
  return (
    <div className={`lpd-float absolute ${className}`} style={{ ...bob(delay, rotate), width: `calc(var(--w) * ${s})` }}>
      <D p={p} className={`w-full ${shadow}`} />
    </div>
  );
}

/** Desktop: the six objects scattered left and right of the centred words. */
export function HeroDevicesScatter({ art }: { art: HeroArt }) {
  const d = sets[art];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-lg:hidden">
      <Streaks className="absolute top-[13%] left-0 w-[9vw] max-w-[9rem]" />
      <Place dev={d.A} p="s" className="top-[9%] left-[4%] [--w:clamp(9rem,15vw,15.5rem)]" delay={0} rotate={-8} />
      <Place dev={d.B} p="s" className="top-[44%] left-[17%] [--w:clamp(3.4rem,4.6vw,4.8rem)]" delay={1.2} rotate={-22} />
      <Place dev={d.C} p="s" className="bottom-[9%] left-[6%] [--w:clamp(8rem,12vw,12.5rem)]" delay={0.7} rotate={6} />

      <Streaks flip className="absolute top-[24%] right-0 w-[9vw] max-w-[9rem]" />
      <Place dev={d.D} p="s" className="top-[7%] right-[4%] [--w:clamp(9rem,15vw,15rem)]" delay={0.4} rotate={7} />
      <Place dev={d.E} p="s" className="top-[45%] right-[7%] [--w:clamp(5rem,8vw,8.5rem)]" delay={1.6} rotate={-5} />
      <Place dev={d.F} p="s" className="right-[15%] bottom-[10%] [--w:clamp(6.5rem,10vw,10.5rem)]" delay={0.9} rotate={9} />
    </div>
  );
}

/**
 * Phones and tablets, part 1: three objects spread across the gap under the
 * intro at different heights and angles.
 */
export function HeroDevicesRow({ art, label }: { art: HeroArt; label: string }) {
  const d = sets[art];
  return (
    <div role="img" aria-label={label} className="relative mx-auto mt-2 h-[5.2rem] min-[360px]:h-[5.6rem] w-full max-w-[26rem] sm:mt-5 sm:h-[8.5rem] sm:max-w-[36rem] lg:hidden">
      <Place dev={d.A} p="r" className="-top-[6%] left-[1%] [--w:30%]" delay={0} rotate={-16} />
      <Place dev={d.E} p="r" className="top-[30%] left-[43%] [--w:12%]" delay={1.6} rotate={-14} />
      <Place dev={d.D} p="r" className="-top-[8%] right-[1%] [--w:29%]" delay={0.4} rotate={12} />
    </div>
  );
}

/** Phones and tablets, part 2: three objects peeking in from the screen edges beside the headline and intro. */
export function HeroDevicesEdges({ art }: { art: HeroArt }) {
  const d = sets[art];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 lg:hidden">
      <Place dev={d.B} p="e" className="top-[0.8rem] -left-[1.2rem] opacity-90 [--w:3.1rem] sm:top-[3rem] sm:left-[2%] sm:[--w:5rem]" delay={0.9} rotate={24} />
      <Place dev={d.C} p="e" className="top-[1.4rem] -right-[1.9rem] opacity-90 [--w:4.8rem] sm:top-[3rem] sm:right-[2%] sm:[--w:7rem]" delay={0.7} rotate={-12} />
      <Place dev={d.F} p="e" className="top-[12.4rem] -left-[2rem] opacity-90 [--w:4.8rem] sm:top-[8rem] sm:left-[2%] sm:[--w:7rem]" delay={1.4} rotate={18} />
    </div>
  );
}
