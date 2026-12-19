import type { Metadata } from "next";
import { Suspense } from "react";
import { PillarBody, PillarShell, PillarSkeleton, pillarMetadata } from "@/components/chennai/PillarPage";
import { getCertificationsPage } from "@/lib/certification-pages";
import { getLivePaths } from "@/lib/service-pages";
import { getSettings } from "@/lib/settings";

/** SKV's certifications on one page (lib/certification-pages.ts). */
export async function generateMetadata(): Promise<Metadata> {
  return pillarMetadata(getCertificationsPage(), await getSettings());
}

export default function CertificationsPage() {
  return (
    <PillarShell>
      <Suspense fallback={<PillarSkeleton />}>
        <Content />
      </Suspense>
    </PillarShell>
  );
}

async function Content() {
  return <PillarBody content={getCertificationsPage()} live={await getLivePaths()} />;
}
