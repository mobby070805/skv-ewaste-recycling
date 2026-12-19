import data from "@/content/certification-pages.json";
import type { PillarContent } from "@/lib/pillar";
import { toPillar, type CmsServicePage } from "@/lib/service-pages";

/**
 * The /certifications page: SKV's TNPCB authorisation and its ISO 14001,
 * ISO 9001:2015 and R2v3 certifications on one page (client page plan, row CH;
 * Devakar chose one page rather than a page per credential, 19 Dec 2026).
 * It uses the service-page layout, but its copy lives here in code
 * (src/content/certification-pages.json), because the CMS has no type for it.
 * Only facts SKV already publishes are used: certificate numbers, issuing
 * bodies and validity dates are not stated until SKV supplies them.
 */

type CertificationPage = CmsServicePage & { schema: PillarContent["schema"] };

const [hub] = data as unknown as CertificationPage[];

export const certificationsPath = "/certifications";

export function getCertificationsPage(): PillarContent {
  return toPillar(hub, "/", hub.schema);
}
