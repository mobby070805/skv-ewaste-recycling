import { revalidateTag } from "next/cache";
import { CMS_TAG } from "@/lib/cms";

/**
 * Called by the CMS (cms/src/index.ts) whenever content changes. Marks all
 * CMS content stale so the next visit fetches the new version. Protected by
 * REVALIDATE_SECRET, which must match the CMS's value.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ ok: false }, { status: 401 });
  }
  // expire: 0 so the next visit gets the edit straight away, not a stale copy first.
  revalidateTag(CMS_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
