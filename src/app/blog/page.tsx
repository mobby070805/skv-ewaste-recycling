import type { Metadata } from "next";
import { getSiteInfo } from "@/lib/settings";
import { Suspense } from "react";
import { ArticleList, ArticleListSkeleton, BlogHero } from "@/components/blog/BlogSections";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { bg, container } from "@/components/ui/Section";

import { fullTitle } from "@/lib/seo";
import { site } from "@/lib/site";

const page = "E-Waste Recycling Blog & Guides";
const title = fullTitle(page);
const description =
  "Guides from SKV E-Waste Recycling Pvt. Ltd. on recycling electronics, destroying data on old drives and clearing offices responsibly.";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteInfo();
  return {
  title: page,
  description,
  alternates: { canonical: "/blog" },
  // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: site.name,
    locale: "en_IN",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} — blog` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};
}

const jsonLdFor = (url: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}/blog#webpage`,
      url: `${url}/blog`,
      name: title,
      description,
      isPartOf: { "@id": `${url}/#website` },
      publisher: { "@id": `${url}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${url}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${url}/blog` },
      ],
    },
  ],
});

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFor(site.url)).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#0a5c1f] focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Header current="/blog" />
      <main id="main" className="center-headings">
        <BlogHero />
        <section aria-label="Articles" className={`${bg.ivory} pb-16 sm:pb-20 lg:pb-24`}>
          <div className={container}>
            <Suspense fallback={<ArticleListSkeleton />}>
              <ArticleList />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
