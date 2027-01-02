import type { Metadata } from "next";
import { RelatedBlogs } from "@/components/blog/RelatedBlogs";
import { Fragment, type ReactNode } from "react";
import { AreaMap } from "@/components/chennai/AreaMap";
import { locationDesign, type LocationDesign, type LocationSection } from "@/lib/location-designs";
import { ChennaiBranches } from "@/components/chennai/ChennaiBranches";
import { ChennaiFeature } from "@/components/chennai/ChennaiFeature";
import { ChennaiQuote } from "@/components/chennai/ChennaiQuote";
import {
  breadcrumbTrail,
  ChennaiAreas,
  ChennaiCategories,
  ChennaiCertifications,
  ChennaiFaq,
  ChennaiFigures,
  ChennaiHero,
  ChennaiIndustries,
  ChennaiServices,
  ChennaiSteps,
  ChennaiWhy,
} from "@/components/chennai/ChennaiSections";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { FindUsOnline } from "@/components/sections/FindUsOnline";
import { container } from "@/components/ui/Section";
import { fullTitle, stripBrand } from "@/lib/seo";
import { SwipeAutoplay } from "@/components/ui/SwipeAutoplay";
import { chennaiBranches } from "@/lib/chennai";
import { getSettings, type Settings } from "@/lib/settings";
import { mediaUrl } from "@/lib/cms";
import type { PillarContent } from "@/lib/pillar";
import { site } from "@/lib/site";

/** Page metadata for a pillar page: title, description, canonical URL and share card. */
export function pillarMetadata(content: PillarContent, settings: Settings): Metadata {
  const name = settings.name;
  // "<meta title or H1> | SKV E-Waste Recycling Pvt. Ltd." (lib/seo.ts); an old "| SKV…" ending in the CMS is dropped.
  const title = stripBrand(content.metaTitle || content.h1);
  const full = fullTitle(title);
  const description = content.description;
  const share = content.shareImage;
  const image = share
    ? { url: mediaUrl(share.url), width: share.width, height: share.height, alt: share.alternativeText || title }
    : { url: "/og-image.jpg", width: 1200, height: 630, alt: `${name} — ${title}` };
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: content.path },
    // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
    openGraph: {
      type: "website",
      url: content.path,
      siteName: name,
      locale: "en_IN",
      title: full,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}

/** Structured data: the service, its Chennai branches and offer list, the page, breadcrumb and FAQs. */
export function pillarJsonLd(content: PillarContent, settings: Settings) {
  const description = content.description;
  const pageUrl = `${site.url}${content.path}`;
  // Credential and hub pages describe the business, not a service.
  if (content.schema !== "service") return pageJsonLd(content, pageUrl);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: content.h1,
        url: pageUrl,
        description,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": "City", name: "Chennai" },
        availableChannel: chennaiBranches(settings.offices).map((o) => ({
          "@type": "ServiceChannel",
          servicePhone: settings.phoneSchema,
          serviceLocation: {
            "@type": "Place",
            name: `${settings.name} — ${o.area}`,
            address: {
              "@type": "PostalAddress",
              streetAddress: o.street,
              addressLocality: o.locality,
              addressRegion: o.region,
              postalCode: o.postalCode,
              addressCountry: "IN",
            },
          },
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: content.offer.title,
          itemListElement: content.offer.items.map((i) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `${i.title} in Chennai`, description: i.body },
          })),
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: content.h1,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${pageUrl}#service` },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        // Same steps as the visible breadcrumb (breadcrumbTrail), then this page.
        itemListElement: [
          ...breadcrumbTrail(content.path).map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.label,
            item: `${site.url}${b.href}`,
          })),
          { "@type": "ListItem", position: breadcrumbTrail(content.path).length + 1, name: content.breadcrumb, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: content.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/** The breadcrumb for structured data: the same steps as the visible one, then this page. */
function breadcrumbLd(content: PillarContent, pageUrl: string) {
  const trail = breadcrumbTrail(content.path);
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      ...trail.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.label, item: `${site.url}${b.href}` })),
      { "@type": "ListItem", position: trail.length + 1, name: content.breadcrumb, item: pageUrl },
    ],
  };
}

/**
 * Structured data for a credential page (a WebPage about the business) or a hub
 * (a CollectionPage listing its pages), with the breadcrumb and FAQs.
 */
function pageJsonLd(content: PillarContent, pageUrl: string) {
  const org = { "@id": `${site.url}/#organization` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": content.schema === "collection" ? "CollectionPage" : "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: content.h1,
        description: content.description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: org,
        publisher: org,
        inLanguage: "en-IN",
        ...(content.schema === "collection" && {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: content.offer.items
              .filter((i) => i.path)
              .map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.title, url: `${site.url}${i.path}` })),
          },
        }),
      },
      breadcrumbLd(content, pageUrl),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: content.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/** The parts of a pillar page that don't depend on its content: header, footer, mobile bar. */
export function PillarShell({ children, current = "/services" }: { children: ReactNode; current?: string }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#0a5c1f] focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      {/* Pillar pages are service pages, so "Services" is underlined in the menu unless the page says otherwise. */}
      <Header current={current} />
      {/* Phones: every section heading is centred (globals.css .center-headings). */}
      <main id="main" className="center-headings">{children}</main>
      <Footer />
      <MobileActionBar />
    </>
  );
}

/**
 * A pillar page's content: its structured data and the shared sections filled
 * with `content`. `live` lists the live paths, so links wait for their page.
 */
/** What a page set to link to no other pages may link to: nothing. */
const noLinks: ReadonlySet<string> = new Set();

export async function PillarBody({ content, live: livePaths }: { content: PillarContent; live: ReadonlySet<string> }) {
  const settings = await getSettings();
  // A page set to link to no other pages (CMS: linkOtherPages off) gets no card, industry or area links.
  const live = content.linkOtherPages ? livePaths : noLinks;
  const loc = locationDesign(content.path.split("/").pop() ?? "");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pillarJsonLd(content, settings)).replace(/</g, "\\u003c"),
        }}
      />
      {loc ? (
        <LocationSections content={content} live={live} design={loc} offices={settings.offices} />
      ) : (
        <>
        <ChennaiHero content={content} />
        <ChennaiFigures />
        <ChennaiWhy content={content} />
        {/* Page sections written for this page only: the first after Why, the rest after the cards. */}
        {content.features[0] && <ChennaiFeature feature={content.features[0]} index={0} />}
        <ChennaiSteps content={content} />
        <ChennaiCategories content={content} live={live} />
        <ChennaiServices content={content} live={live} />
        {content.features.slice(1).map((f, i) => (
          <ChennaiFeature key={f.title} feature={f} index={i + 1} />
        ))}
        <ChennaiIndustries content={content} live={live} />
        <ChennaiCertifications content={content} live={live} />
        {content.branches && (
          <ChennaiBranches title={content.branches.title} intro={content.branches.intro} branches={chennaiBranches(settings.offices)} />
        )}
        <FindUsOnline title={content.findUsTitle} />
        </>
      )}
      <ChennaiFaq content={content} />
      {/* Guides on this page's subject: shown on every page, also those that link to no other service page. */}
      <RelatedBlogs path={content.path} name={content.breadcrumb} />
      <ChennaiAreas live={live} current={content.path} />
      <ChennaiQuote content={content} />
      {/* Phones: card rows slide on their own, like the homepage. */}
      <SwipeAutoplay />
    </>
  );
}

/** Placeholder while a page's content loads after a client-side navigation. */
export function PillarSkeleton() {
  return (
    <div aria-hidden="true" className="bg-white pt-8 pb-24">
      <div className={`${container} grid gap-12 lg:grid-cols-2`}>
        <div className="space-y-5">
          <div className="h-4 w-48 animate-pulse rounded bg-[#eef0ea]" />
          <div className="h-14 w-full animate-pulse rounded bg-[#eef0ea]" />
          <div className="h-14 w-3/4 animate-pulse rounded bg-[#eef0ea]" />
          <div className="h-32 w-full animate-pulse rounded bg-[#f4f5f1]" />
        </div>
        <div className="aspect-[5/4] animate-pulse rounded-[1.5rem] bg-[#eef0ea]" />
      </div>
    </div>
  );
}

/**
 * Location pages: the same parts as a pillar page, in this page's own order,
 * with the area map as its signature section in place of the first feature.
 */
function LocationSections({
  content,
  live,
  design,
  offices,
}: {
  content: PillarContent;
  live: ReadonlySet<string>;
  design: LocationDesign;
  offices: Parameters<typeof chennaiBranches>[0];
}) {
  const [first, ...more] = content.features;
  const parts: Record<LocationSection, ReactNode> = {
    figures: <ChennaiFigures />,
    why: <ChennaiWhy content={content} />,
    map: first ? (
      <AreaMap f={first} scene={design.scene} cta={content.primaryCta} dark={design.mapDark} mapRight={design.mapRight} />
    ) : null,
    steps: <ChennaiSteps content={content} />,
    offer: (
      <>
        <ChennaiCategories content={content} live={live} />
        <ChennaiServices content={content} live={live} />
        {more.map((f, i) => (
          <ChennaiFeature key={f.title} feature={f} index={i + 1} />
        ))}
      </>
    ),
    industries: <ChennaiIndustries content={content} live={live} />,
    certifications: <ChennaiCertifications content={content} live={live} />,
    branches: content.branches ? (
      <ChennaiBranches title={content.branches.title} intro={content.branches.intro} branches={chennaiBranches(offices)} />
    ) : null,
    reviews: <FindUsOnline title={content.findUsTitle} />,
  };
  return (
    <>
      <ChennaiHero content={content} flip={design.heroFlip} />
      {design.order.map((k) => (
        <Fragment key={k}>{parts[k]}</Fragment>
      ))}
    </>
  );
}
