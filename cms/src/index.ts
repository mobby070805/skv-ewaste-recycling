import fs from 'fs';
import path from 'path';
import type { Core } from '@strapi/strapi';

/** Content the website reads without a token: published entries only, read-only. */
const COLLECTIONS = [
  'api::article.article',
  'api::category.category',
  'api::service-page.service-page',
  'api::page.page',
  'api::industry-page.industry-page',
  'api::ad-page.ad-page',
  'api::guide.guide',
];
/** Single types: one entry each, so only `find` exists. */
const SINGLES = ['api::site-setting.site-setting'];
const PUBLIC_READ = [...COLLECTIONS, ...SINGLES];

/**
 * Lets the public (the website) read published content, so no API token has to
 * be created by hand on each server. Runs on every start and only adds what is
 * missing.
 */
async function grantPublicRead(strapi: Core.Strapi) {
  const role = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!role) return;

  for (const uid of PUBLIC_READ) {
    for (const action of SINGLES.includes(uid) ? ['find'] : ['find', 'findOne']) {
      const name = `${uid}.${action}`;
      const exists = await strapi.db
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action: name, role: role.id } });
      if (!exists) {
        await strapi.db
          .query('plugin::users-permissions.permission')
          .create({ data: { action: name, role: role.id } });
      }
    }
  }
}

/**
 * Tells the website to refresh its copy of the content whenever an article or
 * category changes, so new posts appear without a redeploy. Set WEBSITE_URL
 * and REVALIDATE_SECRET (same value as on the website) to turn it on.
 */
function notifyWebsiteOnChange(strapi: Core.Strapi) {
  const site = process.env.WEBSITE_URL;
  const secret = process.env.REVALIDATE_SECRET;
  if (!site || !secret) return;

  // One save in the admin is often several writes (update, then publish), so
  // wait until they have settled and tell the website once. Telling it while a
  // write was still in progress could let a visit re-cache the old version.
  let timer: NodeJS.Timeout | undefined;
  const notify = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fetch(`${site.replace(/\/$/, '')}/api/revalidate`, {
        method: 'POST',
        headers: { 'x-revalidate-secret': secret },
      })
        .then((res) => {
          if (!res.ok) strapi.log.warn(`Website refresh failed: HTTP ${res.status}`);
        })
        .catch((err) => strapi.log.warn(`Website refresh failed: ${err}`));
    }, 1500);
  };

  const writes = ['create', 'update', 'delete', 'publish', 'unpublish', 'discardDraft'];
  strapi.documents.use(async (context, next) => {
    const result = await next();
    if (PUBLIC_READ.includes(context.uid) && writes.includes(context.action)) {
      if (strapi.db.inTransaction()) {
        // Inside a larger save: only notify once it is committed.
        await strapi.db.transaction(({ onCommit }) => onCommit(notify));
      } else {
        notify();
      }
    }
    return result;
  });
}

/**
 * Version of data/service-pages.json. Raise it only when that file was edited
 * in code and the CMS should take the edit: on the next start every page in
 * the file is written over its CMS copy (and published), so edits made in the
 * admin to those pages are lost. Pages that exist only in the CMS are untouched.
 * 1 = first import (30 Nov 2026), 2 = new SEO titles and descriptions,
 * 3 = H2s naming the service and Chennai, two page-only sections each, FAQ swaps (1 Dec 2026),
 * 4 = per-page review heading (findUsTitle), point icons, linkOtherPages off on the scrap buyer pages,
 * 5 = corporate offer cards, degaussing and office demolition service cards, renamed card links (17 Dec 2026),
 * 6 = links on the corporate page's bank, corporate, telecom and government industry cards (17 Dec 2026).
 */
const STARTING_PAGES_VERSION = 6;

/**
 * Brings the CMS up to date with the site's starting service pages
 * (data/service-pages.json): creates them on a new database, and rewrites them
 * when STARTING_PAGES_VERSION goes up. Otherwise it does nothing, so pages are
 * managed in the admin, and deleting one there does not bring it back.
 */
async function importStartingPages(strapi: Core.Strapi) {
  const store = strapi.store({ type: 'core', name: 'skv' });
  const saved = Number(await store.get({ key: 'servicePagesVersion' }));
  // Databases from before versioning only recorded that the first import ran.
  const current = saved || ((await store.get({ key: 'servicePagesImported' })) ? 1 : 0);
  const overwrite = current > 0 && current < STARTING_PAGES_VERSION;

  const file = path.join(strapi.dirs.app.root, 'data', 'service-pages.json');
  const pages = JSON.parse(fs.readFileSync(file, 'utf8')) as { slug: string }[];
  const docs = strapi.documents('api::service-page.service-page');
  for (const page of pages) {
    const existing = await docs.findFirst({ filters: { slug: page.slug } });
    // A page in the file but missing from the CMS (e.g. a new landing page) is always created;
    // existing pages are only rewritten when the version goes up.
    if (!existing) {
      await docs.create({ data: page as never, status: 'published' });
      strapi.log.info(`Service page "${page.slug}" created from data/service-pages.json.`);
    } else if (overwrite) {
      await docs.update({ documentId: existing.documentId, data: page as never });
      await docs.publish({ documentId: existing.documentId });
    }
  }
  if (current !== STARTING_PAGES_VERSION) await store.set({ key: 'servicePagesVersion', value: STARTING_PAGES_VERSION });
  strapi.log.info(`Service pages brought up to version ${STARTING_PAGES_VERSION} (${pages.length} pages).`);
}

/**
 * One-off fixes to service pages already in the CMS, each applied once (by its
 * key) instead of re-importing every page, so admin edits elsewhere are kept.
 * A fix only fills in what is still empty.
 */
const SERVICE_PAGE_FIXES: { key: string; slug: string; industryLinks: Record<string, string> }[] = [
  // 18 Dec 2026: the Manufacturing card links to its new industry page.
  {
    key: 'fix:corporate-manufacturing-link',
    slug: 'corporate-e-waste-recycling-service',
    industryLinks: { manufacturing: '/industries/manufacturing' },
  },
];

async function applyServicePageFixes(strapi: Core.Strapi) {
  const store = strapi.store({ type: 'core', name: 'skv' });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const docs = strapi.documents('api::service-page.service-page') as any;
  for (const fix of SERVICE_PAGE_FIXES) {
    if (await store.get({ key: fix.key })) continue;
    const page = await docs.findFirst({ filters: { slug: fix.slug }, populate: { industries: { populate: ['items'] } } });
    const ind = page?.industries;
    if (ind?.items?.length) {
      let changed = false;
      const items = ind.items.map(({ icon, title, body, pagePath }: Record<string, string | null>) => {
        const link = !pagePath && icon ? fix.industryLinks[icon] : undefined;
        if (link) changed = true;
        return { icon, title, body, pagePath: link ?? pagePath };
      });
      if (changed) {
        const { title, intro, crossLinkLead, crossLinkLabel, crossLinkHref } = ind;
        await docs.update({
          documentId: page.documentId,
          data: { industries: { title, intro, crossLinkLead, crossLinkLabel, crossLinkHref, items } },
        });
        await docs.publish({ documentId: page.documentId });
        strapi.log.info(`Service page "${fix.slug}": ${fix.key} applied.`);
      }
    }
    await store.set({ key: fix.key, value: true });
  }
}

/**
 * Starting content for single types (one entry each), from data/<file>. On a
 * new database the entry is created from the file. Raising `version` rewrites
 * the entry from the file on the next start, overwriting edits made in the
 * admin, so only raise it on purpose.
 */
const STARTING_SINGLES: { uid: string; file: string; version: number }[] = [
  { uid: 'api::site-setting.site-setting', file: 'site-settings.json', version: 1 },
];

async function importStartingSingles(strapi: Core.Strapi) {
  const store = strapi.store({ type: 'core', name: 'skv' });
  for (const { uid, file, version } of STARTING_SINGLES) {
    const key = `importVersion:${uid}`;
    const current = Number(await store.get({ key })) || 0;
    if (current >= version) continue;

    const data = JSON.parse(fs.readFileSync(path.join(strapi.dirs.app.root, 'data', file), 'utf8'));
    // The uid comes from the list above, so the document service is used untyped here.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const docs = strapi.documents(uid as any) as any;
    const existing = await docs.findFirst({});
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const hasDrafts = Boolean((strapi.contentType(uid as any) as any)?.options?.draftAndPublish);
    if (!existing) {
      await docs.create({ data, ...(hasDrafts ? { status: 'published' } : {}) });
    } else if (current > 0) {
      await docs.update({ documentId: existing.documentId, data });
      if (hasDrafts) await docs.publish({ documentId: existing.documentId });
    }
    await store.set({ key, value: version });
    strapi.log.info(`${uid} brought up to version ${version}.`);
  }
}

/**
 * Starting content of the main pages (data/pages/<slug>.json, one file per
 * page). A page missing from the CMS is created from its file on every start.
 * Raising STARTING_MAIN_PAGES_VERSION also rewrites existing pages from their
 * files on the next start, overwriting edits made in the admin, so only raise
 * it on purpose.
 */
// 2 = privacy policy covering Google Analytics (17 Dec 2026).
const STARTING_MAIN_PAGES_VERSION = 2;

async function importStartingMainPages(strapi: Core.Strapi) {
  const store = strapi.store({ type: 'core', name: 'skv' });
  const key = 'importVersion:api::page.page';
  const current = Number(await store.get({ key })) || 0;
  const overwrite = current > 0 && current < STARTING_MAIN_PAGES_VERSION;

  const dir = path.join(strapi.dirs.app.root, 'data', 'pages');
  if (!fs.existsSync(dir)) return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const docs = strapi.documents('api::page.page' as any) as any;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
    const page = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    const existing = await docs.findFirst({ filters: { slug: page.slug } });
    // A page missing from the CMS is always created from its file; existing pages are only
    // rewritten when the version goes up.
    if (!existing) {
      await docs.create({ data: page, status: 'published' });
      strapi.log.info(`Page "${page.slug}" created from data/pages/${file}.`);
    } else if (overwrite) {
      await docs.update({ documentId: existing.documentId, data: page });
      await docs.publish({ documentId: existing.documentId });
    }
  }
  if (current !== STARTING_MAIN_PAGES_VERSION) await store.set({ key, value: STARTING_MAIN_PAGES_VERSION });
}

/**
 * Starting content of the collection types added on 17 Dec 2026: industry
 * pages, ad pages and blog guides. An entry missing from the CMS is created
 * (and published) from its file on every start; existing entries are only
 * rewritten when that type's `version` goes up, which overwrites edits made in
 * the admin, so only raise it on purpose.
 */
const STARTING_COLLECTIONS: {
  uid: string;
  /** Entries, read from data/<path> (a JSON array, or a folder of one JSON file per entry). */
  path: string;
  version: number;
  /** Fields that identify an entry. */
  match: string[];
}[] = [
  { uid: 'api::industry-page.industry-page', path: 'industry-pages.json', version: 1, match: ['slug'] },
  { uid: 'api::ad-page.ad-page', path: 'ad-pages.json', version: 1, match: ['region', 'slug'] },
  { uid: 'api::guide.guide', path: 'guides', version: 1, match: ['slug'] },
];

function readEntries(root: string, rel: string): Record<string, unknown>[] {
  const full = path.join(root, 'data', rel);
  if (!fs.existsSync(full)) return [];
  if (fs.statSync(full).isDirectory()) {
    return fs
      .readdirSync(full)
      .filter((f) => f.endsWith('.json'))
      .map((f) => JSON.parse(fs.readFileSync(path.join(full, f), 'utf8')));
  }
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

async function importStartingCollections(strapi: Core.Strapi) {
  const store = strapi.store({ type: 'core', name: 'skv' });
  for (const { uid, path: rel, version, match } of STARTING_COLLECTIONS) {
    const key = `importVersion:${uid}`;
    const current = Number(await store.get({ key })) || 0;
    const overwrite = current > 0 && current < version;
    // The uid comes from the list above, so the document service is used untyped here.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const docs = strapi.documents(uid as any) as any;
    for (const entry of readEntries(strapi.dirs.app.root, rel)) {
      const filters = Object.fromEntries(match.map((f) => [f, entry[f]]));
      const existing = await docs.findFirst({ filters });
      if (!existing) {
        await docs.create({ data: entry, status: 'published' });
        strapi.log.info(`${uid} ${match.map((f) => entry[f]).join('/')} created from data/${rel}.`);
      } else if (overwrite) {
        await docs.update({ documentId: existing.documentId, data: entry });
        await docs.publish({ documentId: existing.documentId });
      }
    }
    if (current !== version) await store.set({ key, value: version });
  }
}

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    notifyWebsiteOnChange(strapi);
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await grantPublicRead(strapi);
    await importStartingPages(strapi);
    await importStartingSingles(strapi);
    await importStartingMainPages(strapi);
    await importStartingCollections(strapi);
    await applyServicePageFixes(strapi);
  },
};
