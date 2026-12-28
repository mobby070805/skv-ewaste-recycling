import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import iso9001 from "@/assets/images/cert-iso9001.webp";
import iso14001 from "@/assets/images/cert-iso14001.webp";
import r2 from "@/assets/images/cert-r2.webp";
import tnpcb from "@/assets/images/cert-tnpcb.webp";
import { container } from "@/components/ui/Section";
import { getCredentials, getRelatedLinks, type CredentialKey } from "@/lib/certification-pages";
import { JumpLink } from "@/components/ui/JumpLink";

/**
 * The body of /certifications: a plain, document-like section per credential
 * (logo, what it is, who checks it, what it covers, what it means for the
 * customer), then the service pages they back up. No sales blocks: the page
 * supports trust, the hero and booking form around it carry the actions.
 */

const logos: Record<CredentialKey, { src: StaticImageData; alt: string }> = {
  tnpcb: { src: tnpcb, alt: "Tamil Nadu Pollution Control Board (TNPCB) logo" },
  iso14001: { src: iso14001, alt: "ISO 14001 Environmental Management System mark" },
  iso9001: { src: iso9001, alt: "ISO 9001:2015 Quality Management mark" },
  r2: { src: r2, alt: "R2v3 Responsible Recycling mark" },
};

const display = "font-display";
const h2 = `${display} text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance text-[#141414]`;

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-[#2f8a1b]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}

export function CredentialList({ live }: { live: ReadonlySet<string> }) {
  const { title, intro, items } = getCredentials();
  const related = getRelatedLinks().filter((l) => live.has(l.href));
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className="scroll-mt-24 bg-[#faf8f3] py-16 sm:py-20 lg:py-24">
      <div className={container}>
        <div className="max-w-[46rem]">
          <h2 id="credentials-heading" className={h2}>
            {title}
          </h2>
          <p className="mt-5 text-[clamp(1rem,0.93rem+0.3vw,1.14rem)] leading-[1.68] text-[#474747]">{intro}</p>
        </div>

        {/* Jump links: one per credential, like a document's contents. */}
        <nav aria-label="Credentials on this page" className="mt-8">
          <ul className="flex flex-wrap gap-2 max-md:justify-center">
            {items.map((c) => (
              <li key={c.key}>
                <JumpLink contents
                  href={`#${c.key}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-[#d6d3c9] bg-white px-4 text-[0.9rem] font-semibold text-[#141414] transition-colors hover:border-[#2f8a1b] hover:text-[#1f6b2a]"
                >
                  {c.name}
                </JumpLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 space-y-5 sm:space-y-6">
          {items.map((c) => (
            <article
              key={c.key}
              id={c.key}
              aria-labelledby={`${c.key}-heading`}
              className="grid scroll-mt-28 gap-6 rounded-[1rem] border border-[#e6e4dc] bg-white p-5 sm:p-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10"
            >
              <div className="flex flex-col items-center gap-4 rounded-[0.8rem] bg-[#f4f6f1] p-6 text-center">
                <Image src={logos[c.key].src} alt={logos[c.key].alt} sizes="160px" className="h-24 w-auto object-contain" />
                <span className="rounded-full bg-[#e3efdc] px-3 py-1 text-[0.78rem] font-bold tracking-[0.04em] text-[#1f6b2a] uppercase">
                  {c.kind}
                </span>
                <p className="text-[0.85rem] leading-[1.5] text-[#5e5e5e]">{c.issuer}</p>
              </div>
              <div>
                <h3 id={`${c.key}-heading`} className={`${display} text-[1.45rem] leading-tight font-extrabold text-[#141414] sm:text-[1.65rem]`}>
                  {c.name}
                </h3>
                <p className="mt-3 text-[1rem] leading-[1.7] text-[#474747]">{c.about}</p>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className={`${display} text-[0.78rem] font-bold tracking-[0.08em] text-[#141414] uppercase`}>What it covers</p>
                    <ul className="mt-3 space-y-2">
                      {c.covers.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[0.95rem] leading-[1.55] text-[#333]">
                          <Check />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[0.7rem] border-l-4 border-[#2f8a1b] bg-[#f4f6f1] p-4">
                    <p className={`${display} text-[0.78rem] font-bold tracking-[0.08em] text-[#141414] uppercase`}>What it means for you</p>
                    <p className="mt-2 text-[0.95rem] leading-[1.6] text-[#333]">{c.forYou}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-[46rem] text-[0.95rem] leading-[1.65] text-[#474747]">
          Need certificate details for vendor registration?{" "}
          <JumpLink href="#quote" className="font-semibold text-[#0a5c1f] underline underline-offset-4">
            Ask our team
          </JumpLink>{" "}
          and we will share what your onboarding form needs.
        </p>

        {related.length > 0 && (
          <div className="mt-10 border-t border-[#e2dfd6] pt-8">
            <p className={`${display} text-[0.78rem] font-bold tracking-[0.08em] text-[#141414] uppercase`}>Services these credentials cover</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {related.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.98rem] font-semibold text-[#0a5c1f] underline underline-offset-4 hover:text-[#2f8a1b]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
