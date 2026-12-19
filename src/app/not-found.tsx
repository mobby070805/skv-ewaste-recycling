import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Arrow, Eyebrow, Heading, Lede, bg, container, outlineBtn, primaryBtn, sectionY } from "@/components/ui/Section";

/** Shown with a 404 status for blog, Chennai and industry addresses that have no page (src/proxy.ts). */
export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header current="/404" />
      <main id="main" className={`${bg.ivory} ${sectionY}`}>
        <div className={`${container} max-w-3xl text-center`}>
          <Eyebrow className="justify-center">Error 404</Eyebrow>
          <Heading id="not-found-heading">This page doesn&rsquo;t exist</Heading>
          <Lede className="mx-auto">The address may be old or mistyped. Our services and guides are a click away.</Lede>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/services" className={primaryBtn}>
              See our services <Arrow />
            </Link>
            <Link href="/blog" className={outlineBtn}>
              Read the blog
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
