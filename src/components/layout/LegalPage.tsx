import type { ReactNode } from "react";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { JumpLink } from "@/components/ui/JumpLink";

export type LegalSection = { id: string; title: string };

/**
 * Shared layout for the legal pages: a green title band with the last-updated
 * date, then the text beside a "Contents" list that stays in view on desktop
 * (it sits above the text on phones). Each section is an <h2 id> in children,
 * matching an entry in `sections`.
 */
export function LegalPage({
  title,
  updated,
  sections,
  children,
}: {
  title: string;
  /** e.g. "30 November 2026" */
  updated: string;
  sections: LegalSection[];
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="top">
        <div className="bg-[#01341c] text-white">
          <div className="shell pt-10 pb-12 lg:pt-16 lg:pb-16">
            <nav aria-label="Breadcrumb" className="text-[0.82rem] text-white/70">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span aria-hidden="true" className="px-2">
                /
              </span>
              <span aria-current="page" className="font-semibold text-white">
                {title}
              </span>
            </nav>
            <h1 className="display mt-6 text-[clamp(2rem,1.2rem+3.4vw,3.5rem)] text-balance max-sm:text-[2rem] max-sm:leading-[1.12]">
              {title}
            </h1>
            <p className="mt-4 text-[0.95rem] text-white/75">Last updated: {updated}</p>
          </div>
        </div>

        <div className="shell section-y">
          <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[17rem_minmax(0,1fr)]">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav aria-labelledby="legal-contents" className="rounded-[0.9rem] border border-[#e6e3da] bg-white p-5">
                <p id="legal-contents" className="font-display text-[0.72rem] font-bold tracking-[0.08em] text-[#0a5c1f] uppercase">
                  Contents
                </p>
                <ol className="mt-3 space-y-1.5 text-[0.9rem]">
                  {sections.map((s, i) => (
                    <li key={s.id} className="flex gap-2">
                      <span className="w-5 shrink-0 text-[#8a948f] tabular-nums">{i + 1}.</span>
                      <JumpLink contents href={`#${s.id}`} className="text-[#2f3b35] hover:text-[#2f8a1b]">
                        {s.title}
                      </JumpLink>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="legal-body max-w-[46rem]">{children}</div>
          </div>
        </div>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
