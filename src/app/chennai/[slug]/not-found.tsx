import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { bg, container } from "@/components/ui/Section";
import { navLinks } from "@/lib/site";

/** Shown when a /chennai/ address doesn't match a published page. */
export default function ServicePageNotFound() {
  return (
    <>
      <Header current={navLinks.find((l) => l.label === "Services")?.href} enquiry="/contact#enquiry" />
      <main id="main" className={`${bg.ivory} py-20 sm:py-28`}>
        <div className={`${container} max-w-[40rem] text-center`}>
          <h1 className="font-display text-[clamp(1.9rem,1.3rem+2vw,2.8rem)] leading-tight font-[760] tracking-[-0.02em] text-[#141414]">
            This page isn&apos;t here
          </h1>
          <p className="mt-4 text-[1.05rem] leading-[1.7] text-[#474747]">
            It may have moved or been taken down. Here&apos;s everything we do instead.
          </p>
          <Link
            href="/services"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-[#3d9f25] px-5 font-display text-[0.8rem] font-bold tracking-[0.03em] text-white uppercase hover:bg-[#2f8a1b]"
          >
            Our services <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
