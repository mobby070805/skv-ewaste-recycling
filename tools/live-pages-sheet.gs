/**
 * Keeps the "Live URL" sheet matched to the live website.
 *
 * Paste into the sheet's Extensions > Apps Script, save, then run "start" once.
 * After that it runs every hour: new pages in the website's sitemap are added
 * as new rows, and every row's status, page title and date are refreshed.
 * Page names, page types and published dates already in the sheet are never changed.
 */
const SITEMAP = 'https://www.skvewasterecycling.com/sitemap.xml';

/** When the pages from before this script went live. Newer pages get the day the script first finds them. */
const PUBLISHED = {
  '': '2026-11-25',
  '/privacy-policy': '2026-11-25',
  '/terms-of-use': '2026-11-25',
  '/about': '2026-11-30',
  '/contact': '2026-11-30',
  '/services': '2026-11-30',
  '/blog': '2026-11-30',
  '/chennai/e-waste-recycling-service': '2026-11-30',
  '/chennai/corporate-e-waste-recycling-service': '2026-11-30',
  '/chennai/hard-disk-degaussing-service': '2026-11-30',
  '/chennai/office-demolition-service': '2026-11-30',
  '/chennai/computer-scrap-buyers': '2026-12-01',
  '/chennai/laptop-scrap-buyers': '2026-12-01',
  '/chennai/tv-recycling': '2026-12-02',
  '/chennai/battery-recycling': '2026-12-02',
};

/** Run once: updates the sheet now and every hour from then on. */
function start() {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === 'updatePages')
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('updatePages').timeBased().everyHours(1).create();
  updatePages();
}

/** Adds an "SKV pages" menu to the sheet, for updating without waiting for the hour. */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('SKV pages').addItem('Update now', 'updatePages').addToUi();
}

function updatePages() {
  const lock = LockService.getDocumentLock();
  if (!lock.tryLock(30000)) return; // another update is already running
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const { sheet, headerRow, col } = findTable(book);
    const today = Utilities.formatDate(new Date(), book.getSpreadsheetTimeZone(), 'yyyy-MM-dd');

    // Rows already in the sheet, by URL.
    const rows = sheet.getDataRange().getValues();
    const known = {};
    let lastRow = headerRow;
    let lastNumber = 0;
    let chennaiType = 'Chennai service page';
    for (let r = headerRow; r < rows.length; r++) {
      const url = String(rows[r][col.url - 1]).trim();
      if (!/^https?:/.test(url)) continue;
      known[key(url)] = { row: r + 1, url: url, published: rows[r][col.published - 1] };
      lastRow = r + 1;
      lastNumber = Math.max(lastNumber, Number(rows[r][0]) || 0);
      if (url.indexOf('/chennai/') > 0 && rows[r][col.type - 1]) chennaiType = rows[r][col.type - 1];
    }

    // Pages on the website that the sheet doesn't have yet.
    const sitemap = UrlFetchApp.fetch(SITEMAP).getContentText();
    const added = [...sitemap.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
      .map((m) => decode(m[1]))
      .filter((url) => !known[key(url)]);
    added.forEach((url) => {
      known[key(url)] = { row: ++lastRow, url: url, isNew: true };
    });

    const pages = Object.values(known);
    const replies = UrlFetchApp.fetchAll(
      pages.map((p) => ({ url: p.url, muteHttpExceptions: true, followRedirects: false })),
    );

    pages.forEach((p, i) => {
      const code = replies[i].getResponseCode();
      const html = code === 200 ? replies[i].getContentText() : '';
      const title = decode((html.match(/<title[^>]*>([^<]*)/) || [])[1] || '');
      const set = (column, value) => sheet.getRange(p.row, column).setValue(value);
      if (p.isNew) {
        set(1, ++lastNumber);
        set(col.page, pageName(html) || title.split(' | ')[0] || p.url);
        set(col.url, p.url);
        set(col.type, p.url.indexOf('/chennai/') > 0 ? chennaiType : p.url.indexOf('/blog/') > 0 ? 'Blog article' : 'Page');
      }
      set(col.status, code === 200 ? 'Live (200)' : 'Not live (' + code + ')');
      if (title) set(col.title, title);
      set(col.checked, today);
      if (!p.published) {
        const date = PUBLISHED[key(p.url).replace(/^[^/]+/, '')] || (p.isNew ? today : '');
        if (date) set(col.published, date);
      }
    });
  } finally {
    lock.releaseLock();
  }
}

/** Finds the tab with a "Live URL" heading, and which column holds what. */
function findTable(book) {
  for (const sheet of book.getSheets()) {
    const rows = sheet.getDataRange().getValues();
    for (let r = 0; r < Math.min(rows.length, 10); r++) {
      const heads = rows[r].map((h) => String(h).trim().toLowerCase());
      if (heads.indexOf('live url') < 0) continue;
      const at = (name) => {
        const i = heads.findIndex((h) => h === name || h.indexOf(name + ' ') === 0);
        if (i < 0) throw new Error('Column "' + name + '" is missing from the sheet.');
        return i + 1;
      };
      // "Published on" is added after the last heading the first time.
      let published = heads.findIndex((h) => h.indexOf('published') === 0) + 1;
      if (!published) {
        published = heads.reduce((last, h, i) => (h ? i + 1 : last), 0) + 1;
        sheet.getRange(r + 1, published).setValue('Published on');
      }
      return {
        sheet: sheet,
        headerRow: r + 1,
        col: {
          page: heads.indexOf('page') + 1 || at('page'),
          url: at('live url'),
          type: at('page type'),
          status: at('status'),
          title: at('page title'),
          checked: at('checked on'),
          published: published,
        },
      };
    }
  }
  throw new Error('No tab with a "Live URL" heading was found.');
}

/** The page's short name: the last step of its breadcrumb, e.g. "TV Recycling". */
function pageName(html) {
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const crumbs = [].concat(data['@graph'] || data).find((d) => d['@type'] === 'BreadcrumbList');
      if (crumbs) return crumbs.itemListElement[crumbs.itemListElement.length - 1].name;
    } catch (e) {
      // Not readable: fall back to the page title.
    }
  }
  return '';
}

/** Same page with or without https, www or a final slash. */
function key(url) {
  return url.toLowerCase().replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, '');
}

function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();
}
