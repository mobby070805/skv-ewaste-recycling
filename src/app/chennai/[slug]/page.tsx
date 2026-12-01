import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PillarBody, PillarShell, PillarSkeleton, pillarMetadata } from "@/components/chennai/PillarPage";
import { getLivePaths, getServicePage, getServicePageList } from "@/lib/service-pages";
import { getSettings } from "@/lib/settings";

/**
 * Service and landing pages, written in the CMS ("Service page") and
 * published at /chennai/<slug>. Pages known at build time are prerendered;
 * pages published later render on their first visit. Both refresh when the
 * CMS reports an edit.
 */
export async function generateStaticParams() {
  return (await getServicePageList()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/chennai/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [page, settings] = await Promise.all([getServicePage(slug), getSettings()]);
  if (!page) return { title: "Page not found", robots: { index: false } };
  return pillarMetadata(page, settings);
}

/** The header and footer don't depend on the address, so they show at once while the content loads. */
export default function ServicePage({ params }: PageProps<"/chennai/[slug]">) {
  return (
    <PillarShell>
      <Suspense fallback={<PillarSkeleton />}>
        <Content params={params} />
      </Suspense>
    </PillarShell>
  );
}

async function Content({ params }: { params: PageProps<"/chennai/[slug]">["params"] }) {
  const { slug } = await params;
  const [page, live] = await Promise.all([getServicePage(slug), getLivePaths()]);
  if (!page) notFound();
  return <PillarBody content={page} live={live} />;
}
