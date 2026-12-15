import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LandingPageView } from "@/components/landing/LandingPage";
import { getLandingPage, landingPagePath, landingPages } from "@/lib/landing-pages";
import { getSettings } from "@/lib/settings";

/**
 * Ad landing pages at /lp/<region>/<slug>, e.g. /lp/chennai/… and
 * /lp/tamilnadu/… (lib/landing-pages.ts). They carry no menu or footer
 * links, stay out of the sitemap and are marked noindex.
 */
export function generateStaticParams() {
  return landingPages.map((p) => ({ region: p.region, slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lp/[region]/[slug]">): Promise<Metadata> {
  const { region, slug } = await params;
  const page = getLandingPage(region, slug);
  if (!page) return { title: "Page not found", robots: { index: false, follow: false } };
  const { name } = await getSettings();
  const path = landingPagePath(page);
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: path },
    // Paid-traffic page: kept out of search so it doesn't compete with the service page.
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      url: path,
      siteName: name,
      locale: "en_IN",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
  };
}

export default function LandingRoute({ params }: PageProps<"/lp/[region]/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#faf8f3]" />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/lp/[region]/[slug]">["params"] }) {
  const { region, slug } = await params;
  const page = getLandingPage(region, slug);
  if (!page) notFound();
  return <LandingPageView page={page} />;
}
