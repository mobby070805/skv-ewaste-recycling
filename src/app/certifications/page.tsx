import type { Metadata } from "next";
import { RelatedBlogs } from "@/components/blog/RelatedBlogs";
import { Suspense } from "react";
import { CredentialList } from "@/components/certifications/CredentialList";
import { ChennaiFeature } from "@/components/chennai/ChennaiFeature";
import { ChennaiQuote } from "@/components/chennai/ChennaiQuote";
import { ChennaiFaq, ChennaiHero } from "@/components/chennai/ChennaiSections";
import { PillarShell, PillarSkeleton, pillarJsonLd, pillarMetadata } from "@/components/chennai/PillarPage";
import { getCertificationsPage } from "@/lib/certification-pages";
import { getLivePaths } from "@/lib/service-pages";
import { getSettings } from "@/lib/settings";

/**
 * SKV's certifications on one supporting page (lib/certification-pages.ts):
 * the hero and booking form of the service pages, and between them the
 * credentials themselves, how they fit together and the FAQs. No figures
 * strip, sales cards or area lists: it backs up the service pages.
 */
export async function generateMetadata(): Promise<Metadata> {
  return pillarMetadata(getCertificationsPage(), await getSettings());
}

export default function CertificationsPage() {
  return (
    <PillarShell current="/certifications">
      <Suspense fallback={<PillarSkeleton />}>
        <Content />
      </Suspense>
    </PillarShell>
  );
}

async function Content() {
  const content = getCertificationsPage();
  const [settings, live] = await Promise.all([getSettings(), getLivePaths()]);
  const explainer = content.features.find((f) => f.layout === "explainer");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pillarJsonLd(content, settings)).replace(/</g, "\\u003c") }}
      />
      <ChennaiHero content={content} />
      <CredentialList live={live} />
      {explainer && <ChennaiFeature feature={explainer} index={0} />}
      <ChennaiFaq content={content} />
      <RelatedBlogs path="/certifications" />
      <ChennaiQuote content={content} />
    </>
  );
}
