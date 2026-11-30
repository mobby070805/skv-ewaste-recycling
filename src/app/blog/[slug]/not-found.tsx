import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { bg, container } from "@/components/ui/Section";

/** Shown when an article address doesn't match a published article. */
export default function ArticleNotFound() {
  return (
    <>
      <Header current="/blog" enquiry="/contact#enquiry" />
      <main id="main" className={`${bg.ivory} py-20 sm:py-28`}>
        <div className={`${container} max-w-[40rem] text-center`}>
          <h1 className="font-display text-[clamp(1.9rem,1.3rem+2vw,2.8rem)] leading-tight font-[760] tracking-[-0.02em] text-[#141414]">
            This article isn&apos;t here
          </h1>
          <p className="mt-4 text-[1.05rem] leading-[1.7] text-[#474747]">
            It may have been renamed or taken down. Browse the latest posts instead.
          </p>
          <Link
            href="/blog"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-[#3d9f25] px-5 font-display text-[0.8rem] font-bold tracking-[0.03em] text-white uppercase hover:bg-[#2f8a1b]"
          >
            All articles <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
