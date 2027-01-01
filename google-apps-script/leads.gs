/**
 * SKV website leads → Google Sheet.
 *
 * Paste this into the Google Sheet's Apps Script editor (Extensions → Apps
 * Script), set SECRET to the same value as LEADS_WEBHOOK_SECRET on the
 * website's server, then Deploy → New deployment → Web app (Execute as: Me,
 * Who has access: Anyone). Put the deployment's /exec URL in
 * LEADS_WEBHOOK_URL. Full steps: google-apps-script/README.md.
 *
 * Every booking submitted on the website is added as a new row on the
 * "Leads" tab (created with headings on the first lead), and a copy is
 * emailed to NOTIFY_EMAIL, with NOTIFY_CC copied in. The "Status" column starts as "New" for the sales
 * team to update.
 *
 * Bookings from the ad landing pages (/lp/…) go to the "Ads Leads" tab
 * instead, with the campaign details from the ad link. Run
 * createAdsLeadsTab once from the editor to add that tab straight away;
 * otherwise it is created with the first ad lead.
 */

const SECRET = "PASTE-THE-SAME-SECRET-AS-THE-WEBSITE";
const SHEET_NAME = "Leads";
const ADS_SHEET_NAME = "Ads Leads";
/**
 * Where each new lead is emailed, website and ad leads alike. Separate
 * several addresses with commas; NOTIFY_CC can be left as "".
 */
const NOTIFY_EMAIL = "info@skvewaste.com,venkatesh@skvewaste.com";
const NOTIFY_CC = "vencky2020@gmail.com";
const TIMEZONE = "Asia/Kolkata";

const HEADERS = [
  "Received (IST)",
  "Name",
  "Company",
  "Phone",
  "Email",
  "Service",
  "Location",
  "Requirements",
  "Sent via",
  "Page",
  "Status",
];
const FIELDS = ["name", "company", "phone", "email", "service", "location", "message", "channel", "page"];

const ADS_HEADERS = [
  "Received (IST)",
  "Name",
  "Phone",
  "Service",
  "Location",
  "Landing page",
  "Ad source",
  "Campaign",
  "Keyword",
  "Google click ID",
  "Equipment & quantity",
  "Status",
];
const ADS_FIELDS = ["name", "phone", "service", "location", "landingPage", "utmSource", "utmCampaign", "utmTerm", "gclid", "message"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents);
    if (!SECRET || body.secret !== SECRET) return reply({ ok: false, error: "unauthorised" });

    const lead = body.lead || {};
    const fromAd = lead.source === "ads";
    const sheet = fromAd ? adsSheet() : leadsSheet();
    const fields = fromAd ? ADS_FIELDS : FIELDS;
    const received = Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd HH:mm");
    sheet.appendRow([received].concat(fields.map((k) => cell(lead[k]))).concat(["New"]));
    if (lead.check) sheet.getRange(sheet.getLastRow(), checkColumn(sheet)).setValue(cell(lead.check)).setBackground("#fff2cc");
    notify(lead, received, sheet, fromAd);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Opening the /exec URL in a browser shows this, which confirms the deployment works. */
function doGet() {
  return reply({ ok: true, service: "SKV leads" });
}

function leadsSheet() {
  const isNew = !SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const sheet = tab(SHEET_NAME, HEADERS);
  if (isNew) sheet.setColumnWidth(8, 360);
  return sheet;
}

function adsSheet() {
  const sheet = tab(ADS_SHEET_NAME, ADS_HEADERS);
  // A tab made before "Equipment & quantity" was added: insert that column before Status, so rows line up.
  const top = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  if (top.indexOf("Equipment & quantity") === -1 && top.indexOf("Status") !== -1) {
    const status = top.indexOf("Status") + 1;
    sheet.insertColumnBefore(status);
    sheet.getRange(1, status).setValue("Equipment & quantity").setFontWeight("bold").setBackground("#e5f3d7");
  }
  return sheet;
}

/** The "Lead check" column (why a lead looks doubtful), added after the last heading the first time it is needed. */
function checkColumn(sheet) {
  const top = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const at = top.indexOf("Lead check");
  if (at !== -1) return at + 1;
  const col = sheet.getLastColumn() + 1;
  if (col > sheet.getMaxColumns()) sheet.insertColumnAfter(sheet.getMaxColumns());
  sheet.getRange(1, col).setValue("Lead check").setFontWeight("bold").setBackground("#e5f3d7");
  return col;
}

/** Run once from the editor (select it, then Run) to add the "Ads Leads" tab before the first ad lead. */
function createAdsLeadsTab() {
  adsSheet();
}

/** The named tab, created with a bold, frozen heading row if it doesn't exist or is empty. */
function tab(name, headers) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(name) || book.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#e5f3d7");
  }
  return sheet;
}

/**
 * Emails the lead to NOTIFY_EMAIL, copying NOTIFY_CC. The row is already saved, so a mail
 * problem (e.g. the daily sending limit) is logged and never loses the lead.
 */
function notify(lead, received, sheet, fromAd) {
  if (!NOTIFY_EMAIL) return;
  const name = String(lead.name || "").trim();
  const phone = String(lead.phone || "").trim();
  const lines = [
    fromAd ? "New booking from an ad landing page" : "New booking from the website",
    "",
    "Name: " + name,
    "Phone: " + phone,
    "Location: " + (String(lead.location || "").trim() || "Not given"),
    "Service: " + (String(lead.service || "").trim() || "General enquiry"),
    "Equipment & quantity: " + (String(lead.message || "").trim() || "Not given"),
    "Page: " + (String(lead.page || "").trim() || "Unknown"),
    "Received: " + received + " IST",
  ];
  if (fromAd) lines.push("Campaign: " + (String(lead.utmCampaign || "").trim() || "Not tagged"));
  if (lead.check) lines.push("", "CHECK THIS LEAD: " + lead.check);
  lines.push("", "Leads sheet: " + sheet.getParent().getUrl());
  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      cc: NOTIFY_CC,
      subject: (lead.check ? "[Check] " : "") + (fromAd ? "New ad lead: " : "New website lead: ") + name + " (" + phone + ")",
      body: lines.join(String.fromCharCode(10)),
      name: "SKV Website",
    });
  } catch (err) {
    console.error("Lead saved but email failed: " + err);
  }
}

/** Plain text only: a leading = + - @ would otherwise run as a formula. */
function cell(value) {
  const text = String(value == null ? "" : value).slice(0, 2000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
