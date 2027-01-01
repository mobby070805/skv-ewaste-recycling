import type { Metadata } from "next";
import { RelatedBlogs } from "@/components/blog/RelatedBlogs";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { IndustriesCorporate, IndustriesGrid, IndustriesHelp, IndustriesHero } from "@/components/industries/IndustriesSections";
import { getPageMeta, getSection } from "@/lib/page-content";
import { getSiteInfo, type SiteInfo } from "@/lib/settings";

/** The industries hub: links to every industry page (/industries/<slug>) and to the corporate e-waste page. */

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteInfo();
  const { page, title, description } = await getPageMeta("industries");
  return {
    title: page,
    description,
    alternates: { canonical: "/industries" },
    // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
    openGraph: {
      type: "website",
      url: "/industries",
      siteName: site.name,
      locale: "en_IN",
      title,
      description,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} — industries we serve` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  };
}

async function jsonLdFor(site: SiteInfo) {
  const [{ title, description }, grid] = await Promise.all([getPageMeta("industries"), getSection("industries", "industries.grid")]);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${site.url}/industries#webpage`,
        url: `${site.url}/industries`,
        name: title,
        description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#organization` },
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: grid.items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.title,
            url: `${site.url}${item.link}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Industries", item: `${site.url}/industries` },
        ],
      },
    ],
  };
}

export default async function IndustriesPage() {
  const jsonLd = await jsonLdFor(await getSiteInfo());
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
      <Header current="/industries" />
      <main id="main" className="center-headings">
        <IndustriesHero />
        <IndustriesGrid />
        <IndustriesCorporate />
        <RelatedBlogs path="/industries" />
        <IndustriesHelp />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
