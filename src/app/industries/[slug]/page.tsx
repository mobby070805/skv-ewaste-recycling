import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PillarBody, PillarShell, PillarSkeleton, pillarMetadata } from "@/components/chennai/PillarPage";
import { getIndustryPage, getIndustryPageList, getLivePaths } from "@/lib/service-pages";
import { getSettings } from "@/lib/settings";

/**
 * Industry pages (e.g. /industries/banks): e-waste disposal written for one
 * sector, laid out like the Chennai service pages. Copy comes from the CMS
 * ("Industry page" entries; lib/service-pages.ts).
 */
export async function generateStaticParams() {
  return (await getIndustryPageList()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [page, settings] = await Promise.all([getIndustryPage(slug), getSettings()]);
  if (!page) return { title: "Page not found", robots: { index: false } };
  return pillarMetadata(page, settings);
}

export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <PillarShell>
      <Suspense fallback={<PillarSkeleton />}>
        <Content params={params} />
      </Suspense>
    </PillarShell>
  );
}

async function Content({ params }: { params: PageProps<"/industries/[slug]">["params"] }) {
  const { slug } = await params;
  const [page, live] = await Promise.all([getIndustryPage(slug), getLivePaths()]);
  if (!page) notFound();
  return <PillarBody content={page} live={live} />;
}
