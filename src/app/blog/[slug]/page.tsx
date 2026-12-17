import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleSkeleton } from "@/components/blog/BlogSections";
import { CmsArticleView } from "@/components/blog/CmsArticleView";
import { GuideView } from "@/components/blog/GuideView";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { getArticle, mediaUrl } from "@/lib/cms";
import { getGuide, type Guide } from "@/lib/guides";
import { getSettings } from "@/lib/settings";
import { fullTitle, stripBrand } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (guide) return guideMetadata(guide, (await getSettings()).name);
  const [a, { name: siteName }] = await Promise.all([getArticle(slug), getSettings()]);
  if (!a) return { title: "Article not found", robots: { index: false } };

  // Shown as "<title> | SKV E-Waste Recycling Pvt. Ltd." (the layout's template; lib/seo.ts).
  const title = stripBrand(a.seo?.metaTitle || a.title);
  const full = fullTitle(title);
  const description = a.seo?.metaDescription || a.excerpt;
  const share = a.seo?.shareImage ?? a.cover;
  const image = share ? { url: mediaUrl(share.url), width: share.width, height: share.height } : { url: "/og-image.jpg", width: 1200, height: 630 };
  return {
    title,
    description,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${a.slug}`,
      siteName,
      locale: "en_IN",
      title: full,
      description,
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt,
      images: [{ ...image, alt: a.title }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}

/** A built-in guide's search title is used whole (it already ends with the brand). */
function guideMetadata(g: Guide, siteName: string): Metadata {
  const image = { url: g.hero.src, width: g.hero.width, height: g.hero.height, alt: g.heroAlt };
  return {
    title: { absolute: g.metaTitle },
    description: g.metaDescription,
    alternates: { canonical: `/blog/${g.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${g.slug}`,
      siteName,
      locale: "en_IN",
      title: g.metaTitle,
      description: g.metaDescription,
      publishedTime: g.publishedAt,
      modifiedTime: g.updatedAt,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: g.metaTitle, description: g.metaDescription, images: [image.url] },
  };
}

/** The article for this address: a built-in guide, or else the CMS article. */
async function ArticleOrGuide({ params }: { params: Promise<{ slug: string }> }) {
  const guide = await getGuide((await params).slug);
  return guide ? <GuideView g={guide} /> : <CmsArticleView params={params} />;
}

/** Articles live in the CMS; each is rendered on first visit and then cached until it changes. */
export default function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#0a5c1f] focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Header current="/blog" />
      <main id="main">
        <Suspense fallback={<ArticleSkeleton />}>
          <ArticleOrGuide params={params} />
        </Suspense>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
