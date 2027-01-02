# Website leads → Google Sheet + email

Every booking made with the website's form (name, phone, service, optional location, one **Book Now** button) is added as a new row in a Google Sheet, and the same script emails it to SKV (`NOTIFY_EMAIL` in `leads.gs`, set to info@skvewaste.com). Nothing opens on the visitor's side: they see a thank-you message. If the lead can't be saved, the form asks them to call or WhatsApp instead.

Setup takes about 10 minutes and is done once, using the Google account that should own the leads.

## Already set up? Turn on the email notifications

If the sheet and Railway variables are already working, only the script needs updating:

1. Open the Leads sheet → **Extensions → Apps Script**.
2. Copy the `SECRET` line from the current script somewhere safe.
3. Replace everything in the editor with the new [`leads.gs`](leads.gs), then paste your `SECRET` line back in.
4. Check `NOTIFY_EMAIL` (line 28) is the inbox that should receive leads. Separate several addresses with commas.
5. **Save**, then **Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy**. This keeps the same URL, so Railway needs no change.
6. Google asks you to authorise again, now including **Send email as you**. Accept with the same account.
7. Make a test booking on the live site: a row should appear and an email should arrive within a minute.

## 1. Create the sheet

1. Go to [sheets.new](https://sheets.new) and name it, for example **SKV Website Leads**.
2. Share it with anyone on the team who should see leads (Share button, top right).

## 2. Add the script

1. In the sheet, open **Extensions → Apps Script**.
2. Delete everything in the editor and paste in the whole of [`leads.gs`](leads.gs).
3. Make up a long random password for the secret, or generate one in a terminal with `openssl rand -hex 24`.
4. Replace `PASTE-THE-SAME-SECRET-AS-THE-WEBSITE` (line 21) with it, keeping the quotes.
5. Set `NOTIFY_EMAIL` (line 28) to the inbox that should receive each lead.
6. Click **Save** (the disk icon).

## 3. Publish the script as a web app

1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**.
   - "Anyone" only means the website can reach the script. Without the secret, the script refuses to add rows, and the sheet itself stays private.
4. Click **Deploy**. When Google asks, authorise access with the same account (it needs the sheet and **Send email as you**). If you see "Google hasn't verified this app", click **Advanced → Go to (project) (unsafe)**: it's your own script.
5. Copy the **Web app URL**. It ends in `/exec`.
6. To check it, open that URL in a browser. You should see `{"ok":true,"service":"SKV leads"}`.

## 4. Connect the website

Add two environment variables where the website is hosted (Railway → the SKV service → **Variables**), then redeploy:

| Variable | Value |
|---|---|
| `LEADS_WEBHOOK_URL` | The Web app URL from step 3 (ends in `/exec`) |
| `LEADS_WEBHOOK_SECRET` | The same secret you put in the script |

To run the site locally with leads switched on, put the same two lines in a file named `.env.local` in the project folder. It's git-ignored, so it is never committed.

## 5. Test

Make a booking on the live site. Within a few seconds a **Leads** tab appears in the sheet with headings and your test row, and the lead arrives by email.

| Column | Contents |
|---|---|
| Received (IST) | Date and time, India time |
| Name, Phone, Service, Location | What the visitor entered (Service and Location may be blank) |
| Company, Email, Requirements | Kept from the older, longer form; blank for new bookings |
| Sent via | "Website form" (older rows say Email or WhatsApp) |
| Page | The page the form was on |
| Status | Starts as "New"; change it as you follow up (e.g. Contacted, Quoted, Won, Lost) |

## Good to know

- **Changing the script later:** use **Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy**. This keeps the same URL. A "New deployment" would give a new URL that you'd have to put into Railway again.
- **Changing the secret:** update it in both the script (then redeploy as above) and Railway.
- **Spam protection:** the form has a hidden field that only bots fill in, and those submissions are dropped silently. Each visitor can submit at most 5 times in 10 minutes.
- **False leads:** names without letters and numbers that can't be real are refused, and the same form sent twice is saved once (`src/lib/lead-check.ts`). Doubtful leads are still saved, with the reason in a **Lead check** column and `[Check]` in the email subject. The column needs the current `leads.gs`: update it with the steps at the top of this page.
- **If rows stop appearing:** visitors see a message asking them to call or WhatsApp, so they aren't left without a reply, but the booking isn't saved. Check the Railway logs for lines starting with `[leads]`, and open the `/exec` URL to make sure the script is still deployed.
- **If rows appear but no email arrives:** the row is always saved first. Check spam, check `NOTIFY_EMAIL`, and look in Apps Script → **Executions** for "email failed". Google allows about 100 emails a day from a free Gmail account (1,500 on Google Workspace).
