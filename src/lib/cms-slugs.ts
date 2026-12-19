/**
 * Which CMS pages exist, for the proxy (src/proxy.ts): a made-up address under
 * /blog/, /chennai/ or /industries/ should answer 404, not a 200 page that says
 * "not found" (Google calls that a soft 404). The pages themselves can't set
 * the status, because they stream and the status is sent before the content
 * is known.
 *
 * Each section's slugs are read from the CMS's public API and kept for a
 * minute. A slug not in the list is looked up again before answering 404, so a
 * page published a moment ago still opens. If the CMS can't be reached the
 * address is let through and the page shows its usual message.
 */

const STRAPI_URL = process.env.STRAPI_URL?.replace(/\/+$/, "") ?? "";

/** The CMS collections behind each section. Blog posts are articles or guides. */
const sections: Record<string, string[]> = {
  "/blog/": ["/articles", "/guides"],
  "/chennai/": ["/service-pages"],
  "/industries/": ["/industry-pages"],
};

const TTL_MS = 60_000;
/** Don't ask the CMS again for a missing slug more often than this. */
const RECHECK_MS = 5_000;

type Entry = { at: number; slugs: ReadonlySet<string> | null };
const cache = new Map<string, Entry>();
const pending = new Map<string, Promise<Entry>>();

async function readSlugs(collections: string[]): Promise<ReadonlySet<string> | null> {
  try {
    const lists = await Promise.all(
      collections.map(async (c) => {
        const res = await fetch(`${STRAPI_URL}/api${c}?fields[0]=slug&pagination[pageSize]=100`, {
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(3000),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status} for ${c}`);
        const body = (await res.json()) as { data: { slug: string }[]; meta?: { pagination?: { pageCount?: number } } };
        // More than one page of entries: don't guess, let every address through.
        if ((body.meta?.pagination?.pageCount ?? 1) > 1) throw new Error(`more than 100 entries in ${c}`);
        return body.data.map((d) => d.slug);
      }),
    );
    return new Set(lists.flat());
  } catch (err) {
    console.error("[cms-slugs] could not read slugs:", err);
    return null;
  }
}

function load(section: string): Promise<Entry> {
  let p = pending.get(section);
  if (!p) {
    p = readSlugs(sections[section])
      .then((slugs) => {
        const entry = { at: Date.now(), slugs };
        cache.set(section, entry);
        return entry;
      })
      .finally(() => pending.delete(section));
    pending.set(section, p);
  }
  return p;
}

/** True only when the CMS was read and has no page at this address. */
export async function isMissingCmsPage(path: string): Promise<boolean> {
  if (!STRAPI_URL) return false;
  const section = Object.keys(sections).find((s) => path.startsWith(s));
  if (!section) return false;
  const slug = path.slice(section.length);
  if (!slug || slug.includes("/")) return false;

  let entry = cache.get(section);
  if (!entry || Date.now() - entry.at > TTL_MS) entry = await load(section);
  if (!entry.slugs || entry.slugs.has(slug)) return false;
  // Possibly published since the list was read: look once more.
  if (Date.now() - entry.at > RECHECK_MS) entry = await load(section);
  return entry.slugs !== null && !entry.slugs.has(slug);
}
