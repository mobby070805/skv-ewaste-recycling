import type { Metadata } from "next";
import { RelatedBlogs } from "@/components/blog/RelatedBlogs";
import { getPageMeta } from "@/lib/page-content";
import { getSiteInfo, type SiteInfo } from "@/lib/settings";
import { AboutHero } from "@/components/about/AboutHero";
import { Credentials } from "@/components/about/Credentials";
import { FollowUs } from "@/components/about/FollowUs";
import { Founder, founderPhoto } from "@/components/about/Founder";
import { WhatWeDo } from "@/components/about/WhatWeDo";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { FinalCta } from "@/components/sections/FinalCta";
import { FindUsOnline } from "@/components/sections/FindUsOnline";
import { Locations } from "@/components/sections/Locations";
import { Operations } from "@/components/sections/Operations";
import { WhySkv } from "@/components/sections/WhySkv";
import { SwipeAutoplay } from "@/components/ui/SwipeAutoplay";



export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteInfo();
  const { page, title, description } = await getPageMeta("about");
  return {
  title: page,
  description,
  alternates: { canonical: "/about" },
  // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
  openGraph: {
    type: "website",
    url: "/about",
    siteName: site.name,
    locale: "en_IN",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} — about us` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};
}

const jsonLdFor = (site: SiteInfo, { title, description }: { title: string; description: string }) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${site.url}/about#webpage`,
      url: `${site.url}/about`,
      name: title,
      description,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "Person",
      "@id": `${site.url}/about#founder`,
      name: site.founder.name,
      jobTitle: site.founder.role,
      image: `${site.url}${founderPhoto.src}`,
      worksFor: { "@id": `${site.url}/#organization` },
      sameAs: site.founder.linkedin ? [site.founder.linkedin] : [],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "About", item: `${site.url}/about` },
      ],
    },
  ],
});

export default async function AboutPage() {
  const jsonLd = jsonLdFor(await getSiteInfo(), await getPageMeta("about"));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#0a5c1f] focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Header current="/about" />
      <main id="main" className="center-headings">
        <AboutHero />
        <WhatWeDo />
        <Founder />
        <Credentials />
        <Operations />
        <WhySkv />
        <Locations />
        <FindUsOnline />
        <FollowUs />
        <RelatedBlogs path="/about" className="bg-white" />
        <FinalCta />
      </main>
      <Footer />
      <MobileActionBar />
      <SwipeAutoplay />
    </>
  );
}
