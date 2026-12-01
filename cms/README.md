# SKV content manager (Strapi)

This folder is the content manager for the SKV website. The Chennai service
and landing pages and the blog are written and published here. The homepage,
About and Contact pages will move here in a later phase.

- **Website** (repo root): reads published content over Strapi's public API. It
  never sees drafts.
- **Strapi** (this folder): admin panel for editors at `/admin`, with its own
  database and uploaded images.

When an editor saves or publishes, Strapi tells the website (`/api/revalidate`).
The change shows on the site within a few seconds, with no redeploy.

## Content types

| Type | What it's for |
| --- | --- |
| **Service page** | A service or landing page at `/chennai/<slug>`, in the service page layout: hero, why choose us, steps, what we do, industries, certifications, branches, FAQs and the booking form. |
| **Article** | A blog post: title, web address (slug), short summary, cover image, body, category, author name, SEO fields. Drafts stay private until published. |
| **Category** | Groups articles, e.g. "Guides". |

### Service pages

- **Edit a page:** open it, change the text, then **Publish**. The site updates within seconds.
- **Add a landing page:** easiest is to open an existing page, use **Duplicate**, then change the
  title, slug and text. Publishing it makes it live at `/chennai/<slug>`. Write each page's text
  fresh rather than copying sentences from another page, so search engines don't see duplicates.
- **Meta title:** if filled in, it is the page's complete title in Google, used exactly as written
  (keep it under about 60 characters). If left empty, the heading plus "| SKV E-Waste Recycling"
  is used.
- **Links that wait for their page:** a "What we do" card's *page path*, the industries link line,
  and the "Other Locations We Serve in Chennai" chips only show once the page they point to is
  published. Area pages are expected at addresses like `/chennai/e-waste-recycling-ambattur`
  (the list is in `src/lib/chennai.ts`).
- **Hero picture:** pick one of the built-in photos, or upload an image to use instead.
- The four main service pages are also linked from the menu and homepage, so don't unpublish
  or rename them.

`data/service-pages.json` holds the four pages' starting content. Strapi imports it the first
time it starts with an empty database. If that file is changed in code later, raise
`STARTING_PAGES_VERSION` in `src/index.ts`. On its next start, Strapi rewrites those pages from the
file. That overwrites any edits made to them in the admin, so only do it on purpose. The website also falls back to it if Strapi can't
be reached, so the main service pages never go down with the CMS. After launch, edit pages in
the admin, not in that file.

### Articles

Writing tips:
- The **slug** becomes the address: `/blog/<slug>`. Don't change it after publishing, or links to the old address stop working.
- Fill in **SEO → meta title / description** when the post title or summary isn't right for Google. If left empty, the title and summary are used.
- Give every image **alternative text** (Media Library → edit image).

## Run it locally

```bash
cd cms
npm install
cp .env.example .env    # then replace every "tobemodified" value
npm run develop         # http://localhost:1337/admin
```

The first visit to `/admin` asks you to create the admin account.

Locally it stores data in `cms/.tmp/data.db` (SQLite). To try the blog with
an example post, stop Strapi, then run `npm run seed:sample`.

For the website to read it, the repo root's `.env.local` needs:

```
STRAPI_URL=http://localhost:1337
REVALIDATE_SECRET=<same value as REVALIDATE_SECRET in cms/.env>
```

## Deploy on Railway

The CMS runs as a **second service** in the same Railway project as the
website, with its own Postgres database.

### 1. Add Postgres

In the Railway project: **+ Create → Database → PostgreSQL**.

### 2. Add the CMS service

**+ Create → GitHub Repo →** this repository. Then, in the new service's
**Settings**:

- **Root Directory:** `cms`
- **Build command:** `npm run build` (usually detected)
- **Start command:** `npm run start` (usually detected)
- **Networking → Generate Domain** (or add a custom one such as
  `cms.skvewasterecycling.com`). This is the CMS's public address.

### 3. Give uploads somewhere permanent

Uploaded images are saved as files. Without a volume they disappear on every
redeploy.

In the CMS service: **+ Create → Volume**, mount path `/app/public/uploads`.

### 4. CMS variables

In the CMS service's **Variables** tab:

| Variable | Value |
| --- | --- |
| `NODE_ENV` | `production` |
| `DATABASE_CLIENT` | `postgres` |
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` (Railway's reference to the database) |
| `PUBLIC_URL` | The CMS's https address from step 2, e.g. `https://cms.skvewasterecycling.com` |
| `APP_KEYS` | Four random values, comma-separated |
| `API_TOKEN_SALT` | Random value |
| `ADMIN_JWT_SECRET` | Random value |
| `TRANSFER_TOKEN_SALT` | Random value |
| `JWT_SECRET` | Random value |
| `ENCRYPTION_KEY` | Random value |
| `WEBSITE_URL` | The website's address, e.g. `https://www.skvewasterecycling.com` |
| `REVALIDATE_SECRET` | Random value. The website needs the same one (step 5). |

Generate each random value with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Use new values for production. Don't reuse the ones in your local `cms/.env`.

### 5. Website variables

In the **website** service's **Variables** tab, add:

| Variable | Value |
| --- | --- |
| `STRAPI_URL` | The CMS's https address (same as `PUBLIC_URL` above) |
| `REVALIDATE_SECRET` | The same value as the CMS's `REVALIDATE_SECRET` |

Redeploy the website after adding them: the image settings read `STRAPI_URL`
at build time.

The first start imports the four service pages, so the site's pages are there straight away.

### 6. Create the admin account

Open `https://<cms address>/admin` and create the first admin user straight
away. Until you do, anyone who finds the address could claim it. Invite other
editors from **Settings → Users**, with the **Author** or **Editor** role.

### 7. Optional: only rebuild what changed

Both services build from the same repo. To stop each from redeploying when
the other's files change, set **Settings → Watch Paths**:

- CMS service: `/cms/**`
- Website service: `/**` and `!/cms/**`

## Checking it works

1. Open `<website>/chennai/hard-disk-degaussing-service`. It should show the page as written in Strapi.
2. Publish an article in the admin.
3. Open `<website>/blog`. The article should appear within a few seconds.
4. Edit and re-publish it, then reload the article page. The change shows.

If nothing appears:
- Check the website's `STRAPI_URL`.
- Check `<cms address>/api/articles` and `<cms address>/api/service-pages`. They should list
  published entries as JSON.

If edits don't show:
- Check that `REVALIDATE_SECRET` is the same on both services.
- Look in the CMS logs for "Website refresh failed".

Running both locally: Strapi's saves make the website's dev server busy
re-scanning files, so the refresh notice can arrive late or not at all. To
refresh by hand:
`curl -X POST -H "x-revalidate-secret: <secret>" http://localhost:3000/api/revalidate`.
This doesn't happen on Railway, where the two run separately.
