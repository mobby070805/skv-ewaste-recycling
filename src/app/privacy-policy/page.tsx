import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { RichText } from "@/components/layout/RichText";
import { getPageContent, getPageMeta } from "@/lib/page-content";
import { contentsOf, mapText } from "@/lib/rich-text";
import { fullTitle } from "@/lib/seo";
import { fillDetails, getSettings, getSiteInfo } from "@/lib/settings";

/**
 * The text is written in the CMS (Page "privacy-policy": its rich-text Content and Last
 * updated date). Placeholders such as {legalName}, {email} and {phone} are
 * filled from the site settings; the Contents list is built from its headings.
 */
export async function generateMetadata(): Promise<Metadata> {
  const [site, { page, description }] = await Promise.all([getSiteInfo(), getPageMeta("privacy-policy")]);
  return {
    title: page,
    description,
    alternates: { canonical: "/privacy-policy" },
    // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
    openGraph: {
      type: "website",
      url: "/privacy-policy",
      siteName: site.name,
      locale: "en_IN",
      title: fullTitle(page),
      description,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: fullTitle(page), description, images: ["/og-image.jpg"] },
  };
}

export default async function PrivacyPolicy() {
  const [page, settings] = await Promise.all([getPageContent("privacy-policy"), getSettings()]);
  const content = mapText(page.content, (text) => fillDetails(text, settings));
  return (
    <LegalPage title={page.metaTitle} updated={page.lastUpdated} sections={contentsOf(content)}>
      <RichText content={content} />
    </LegalPage>
  );
}
