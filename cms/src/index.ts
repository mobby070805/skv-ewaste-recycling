import fs from 'fs';
import path from 'path';
import type { Core } from '@strapi/strapi';

/** Content the website reads without a token: published entries only, read-only. */
const PUBLIC_READ = ['api::article.article', 'api::category.category', 'api::service-page.service-page'];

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
    for (const action of ['find', 'findOne']) {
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
 * 1 = first import (30 Nov 2026), 2 = new SEO titles and descriptions.
 */
const STARTING_PAGES_VERSION = 2;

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
  if (current >= STARTING_PAGES_VERSION) return;

  const file = path.join(strapi.dirs.app.root, 'data', 'service-pages.json');
  const pages = JSON.parse(fs.readFileSync(file, 'utf8')) as { slug: string }[];
  const docs = strapi.documents('api::service-page.service-page');
  for (const page of pages) {
    const existing = await docs.findFirst({ filters: { slug: page.slug } });
    if (!existing) {
      await docs.create({ data: page as never, status: 'published' });
    } else if (current > 0) {
      await docs.update({ documentId: existing.documentId, data: page as never });
      await docs.publish({ documentId: existing.documentId });
    }
  }
  await store.set({ key: 'servicePagesVersion', value: STARTING_PAGES_VERSION });
  strapi.log.info(`Service pages brought up to version ${STARTING_PAGES_VERSION} (${pages.length} pages).`);
}

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    notifyWebsiteOnChange(strapi);
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await grantPublicRead(strapi);
    await importStartingPages(strapi);
  },
};
