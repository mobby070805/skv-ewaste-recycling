import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { ServicesGrid, ServicesHelp, ServicesHero } from "@/components/services/ServicesSections";
import { mainServices, site } from "@/lib/site";

const title = "E-Waste Services in Chennai & Mumbai";
const description =
  "SKV's four main services: e-waste recycling for homes and shops, corporate e-waste recycling, hard disk degaussing and office demolition. Choose a service or ask us which one fits.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
  openGraph: {
    type: "website",
    url: "/services",
    siteName: site.name,
    locale: "en_IN",
    title: `${title} | ${site.name}`,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} — services` }],
  },
  twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: ["/og-image.jpg"] },
};

const jsonLd = {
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
};

export default function ServicesPage() {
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
      <Header current="/services" enquiry="#enquiry" />
      <main id="main">
        <ServicesHero />
        <ServicesGrid />
        <ServicesHelp />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
