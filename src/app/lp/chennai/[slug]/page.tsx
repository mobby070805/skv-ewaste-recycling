import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LandingPageView } from "@/components/landing/LandingPage";
import { getLandingPage, landingPages } from "@/lib/landing-pages";
import { adLandingBase } from "@/lib/pages";
import { getSettings } from "@/lib/settings";

/**
 * Ad landing pages at /lp/chennai/<slug> (lib/landing-pages.ts). They carry
 * no menu or footer links, stay out of the sitemap and are marked noindex.
 */
export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lp/chennai/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) return { title: "Page not found", robots: { index: false, follow: false } };
  const { name } = await getSettings();
  const path = `${adLandingBase}${page.slug}`;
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

export default function LandingRoute({ params }: PageProps<"/lp/chennai/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#faf8f3]" />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: PageProps<"/lp/chennai/[slug]">["params"] }) {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) notFound();
  return <LandingPageView page={page} />;
}
