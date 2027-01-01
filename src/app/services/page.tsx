import type { Metadata } from "next";
import { RelatedBlogs } from "@/components/blog/RelatedBlogs";
import { getPageMeta } from "@/lib/page-content";
import { getSiteInfo, type SiteInfo } from "@/lib/settings";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { ServicesByItem, ServicesGrid, ServicesHelp, ServicesHero } from "@/components/services/ServicesSections";
import { mainServices } from "@/lib/site";


export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteInfo();
  const { page, title, description } = await getPageMeta("services");
  return {
  title: page,
  description,
  alternates: { canonical: "/services" },
  // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
  openGraph: {
    type: "website",
    url: "/services",
    siteName: site.name,
    locale: "en_IN",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} — services` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};
}

const jsonLdFor = (site: SiteInfo, { title, description }: { title: string; description: string }) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${site.url}/services#webpage`,
      url: `${site.url}/services`,
      name: title,
      description,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#organization` },
      inLanguage: "en-IN",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: mainServices.map((m, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: m.name,
          url: `${site.url}${m.path}`,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      ],
    },
  ],
});

export default async function ServicesPage() {
  const jsonLd = jsonLdFor(await getSiteInfo(), await getPageMeta("services"));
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
      <Header current="/services" />
      <main id="main" className="center-headings">
        <ServicesHero />
        <ServicesGrid />
        <ServicesByItem />
        <RelatedBlogs path="/services" />
        <ServicesHelp />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
