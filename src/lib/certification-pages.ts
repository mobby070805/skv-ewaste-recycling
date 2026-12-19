import data from "@/content/certification-pages.json";
import type { PillarContent } from "@/lib/pillar";
import { toPillar, type CmsServicePage } from "@/lib/service-pages";

/**
 * The /certifications page: SKV's TNPCB authorisation and its ISO 14001,
 * ISO 9001:2015 and R2v3 certifications on one page (client page plan, row CH;
 * Devakar chose one page rather than a page per credential, 19 Dec 2026).
 * It is a supporting page, not a sales page (Devakar, 19 Dec 2026): the
 * service-page hero and booking form, then one section per credential, the
 * explainer and FAQs (components/certifications). Its copy lives here in code
 * (src/content/certification-pages.json), because the CMS has no type for it.
 * Only facts SKV already publishes are used: certificate numbers, issuing
 * bodies and validity dates are not stated until SKV supplies them.
 */

export type CredentialKey = "tnpcb" | "iso14001" | "iso9001" | "r2";

export type Credential = {
  key: CredentialKey;
  name: string;
  kind: string;
  issuer: string;
  about: string;
  covers: string[];
  forYou: string;
};

type CertificationPage = CmsServicePage & {
  schema: PillarContent["schema"];
  credentials: { title: string; intro: string; items: Credential[] };
  related: { label: string; href: string }[];
};

const [hub] = data as unknown as CertificationPage[];

export const certificationsPath = "/certifications";

export function getCertificationsPage(): PillarContent {
  return toPillar(hub, "/", hub.schema);
}

/** One section per credential: what it is, who checks it, what it covers. */
export function getCredentials() {
  return hub.credentials;
}

/** Service pages the credentials back up, linked once they are live. */
export function getRelatedLinks() {
  return hub.related;
}
