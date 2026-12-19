import type { Metadata } from "next";
import { getPageMeta } from "@/lib/page-content";
import { getSiteInfo, type SiteInfo } from "@/lib/settings";
import { ContactBook, ContactHero, ContactOffices } from "@/components/contact/ContactSections";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { FindUsOnline } from "@/components/sections/FindUsOnline";



export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteInfo();
  const { page, title, description } = await getPageMeta("contact");
  return {
  title: page,
  description,
  alternates: { canonical: "/contact" },
  // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
  openGraph: {
    type: "website",
    url: "/contact",
    siteName: site.name,
    locale: "en_IN",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} — contact us` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};
}

const jsonLdFor = (site: SiteInfo, { title, description }: { title: string; description: string }) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${site.url}/contact#webpage`,
      url: `${site.url}/contact`,
      name: title,
      description,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#organization` },
      inLanguage: "en-IN",
      // The same business as the homepage's Organization + RecyclingCenter (a LocalBusiness type).
      mainEntity: {
        "@type": ["Organization", "RecyclingCenter"],
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        image: `${site.url}/og-image.jpg`,
        telephone: site.phoneSchema,
        email: site.email,
        areaServed: [
          { "@type": "City", name: "Chennai" },
          { "@type": "City", name: "Mumbai" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: site.offices[0].street,
          addressLocality: site.offices[0].locality,
          addressRegion: site.offices[0].region,
          postalCode: site.offices[0].postalCode,
          addressCountry: "IN",
        },
        location: site.offices.map((o) => ({
          "@type": "Place",
          name: `${site.name} — ${o.city}, ${o.area}`,
          address: {
            "@type": "PostalAddress",
            streetAddress: o.street,
            addressLocality: o.locality,
            addressRegion: o.region,
            postalCode: o.postalCode,
            addressCountry: "IN",
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${site.url}/contact` },
      ],
    },
  ],
});

export default async function ContactPage() {
  const jsonLd = jsonLdFor(await getSiteInfo(), await getPageMeta("contact"));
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
      <Header current="/contact" enquiry="#enquiry" />
      <main id="main" className="center-headings">
        <ContactHero />
        <ContactBook />
        <ContactOffices />
        <FindUsOnline />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
