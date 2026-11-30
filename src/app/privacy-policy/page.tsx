import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/layout/LegalPage";
import { fullTitle } from "@/lib/seo";
import { offices, site } from "@/lib/site";

const page = "Privacy Policy";
const description =
  "How SKV E-Waste Recycling Pvt. Ltd. collects, uses and protects the information you share through this website, including enquiry form details.";

export const metadata: Metadata = {
  title: page,
  description,
  alternates: { canonical: "/privacy-policy" },
  // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
  openGraph: {
    type: "website",
    url: "/privacy-policy",
    siteName: site.name,
    locale: "en_IN",
    title: fullTitle(page),
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: fullTitle(page), description, images: ["/og-image.jpg"] },
};

/**
 * Written for India's Digital Personal Data Protection Act, 2023 and the
 * Information Technology Act, 2000, and describing only what this website
 * actually does (see src/app/api/leads, google-apps-script/leads.gs). If the
 * site starts using analytics, advertising pixels or new processors, update
 * sections 3, 6 and 7 and the date.
 */
const UPDATED = "30 November 2026";

const sections: LegalSection[] = [
  { id: "who-we-are", title: "Who we are" },
  { id: "scope", title: "What this policy covers" },
  { id: "what-we-collect", title: "Information we collect" },
  { id: "how-we-use", title: "How we use it" },
  { id: "devices", title: "Data on devices you give us" },
  { id: "sharing", title: "Who we share it with" },
  { id: "cookies", title: "Cookies and tracking" },
  { id: "retention", title: "How long we keep it" },
  { id: "security", title: "How we protect it" },
  { id: "your-rights", title: "Your rights" },
  { id: "children", title: "Children" },
  { id: "transfers", title: "Storage outside India" },
  { id: "grievance", title: "Grievance Officer" },
  { id: "changes", title: "Changes to this policy" },
];

export default function PrivacyPolicy() {
  const head = offices[0];
  return (
    <LegalPage title={page} updated={UPDATED} sections={sections}>
      <p>
        {site.legalName} (&ldquo;SKV&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains
        what personal data we collect through this website, why we collect it, how we look after it and the choices you
        have. We wrote it to follow the Digital Personal Data Protection Act, 2023 and the Information Technology Act,
        2000 of India.
      </p>

      <h2 id="who-we-are">1. Who we are</h2>
      <p>
        {site.legalName} is an e-waste collection and recycling company with offices in Chennai and Mumbai. For the
        personal data described here, SKV is the <strong>data fiduciary</strong>: we decide why and how it is used.
      </p>
      <address className="legal-card">
        <strong>{site.legalName}</strong>
        <br />
        {head.lines.join(" ")}
        <br />
        Email: <a href={`mailto:${site.email}`}>{site.email}</a> · Phone:{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>
      </address>

      <h2 id="scope">2. What this policy covers</h2>
      <p>
        This policy covers skvewasterecycling.com and the enquiries you make through it, or by phone, email or WhatsApp
        using the details shown on it. The services we provide to businesses (collection, data destruction, recycling
        and related work) may also be covered by a separate agreement, which takes priority where it says something
        different.
      </p>

      <h2 id="what-we-collect">3. Information we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li>
          <strong>Booking and enquiry form:</strong> your name and phone number, and, if you choose to give them, the
          service you need and your location.
        </li>
        <li>
          <strong>Calls, emails and WhatsApp messages:</strong> your contact details and whatever you choose to tell us,
          such as the equipment you want to recycle, quantities, photos, your address and preferred dates.
        </li>
        <li>
          <strong>When we work for you:</strong> the names and contact details of the people we deal with, pickup
          addresses, and lists of the equipment collected (such as asset tags or serial numbers) needed for
          collection records and certificates.
        </li>
      </ul>
      <h3>Information collected automatically</h3>
      <ul>
        <li>
          <strong>Technical data:</strong> like most websites, our hosting provider records basic request information
          (IP address, browser type, the page requested and the time) to run the site securely and fix problems.
        </li>
        <li>
          <strong>Spam protection:</strong> when you submit the form, your IP address is used briefly to limit repeated
          submissions. It is not stored with your enquiry.
        </li>
      </ul>
      <p>
        We do not ask for, and you should not send through this website, payment card details, passwords, government
        ID numbers or health information.
      </p>

      <h2 id="how-we-use">4. How we use it</h2>
      <p>We use your personal data only to:</p>
      <ul>
        <li>respond to your enquiry, give you a quote and arrange an inspection or pickup;</li>
        <li>provide the services you ask for, and issue the collection, recycling or data destruction records that go with them;</li>
        <li>keep the business, tax and environmental compliance records we are required to keep;</li>
        <li>keep this website and our systems secure and working properly.</li>
      </ul>
      <p>
        When you submit the form or contact us, you consent to us using your details for these purposes. Some records
        are kept because the law requires it. We do not sell your personal data, and we do not use it for advertising
        or send you marketing without asking you first.
      </p>

      <h2 id="devices">5. Data on devices you give us</h2>
      <p>
        Computers, phones, hard drives and other equipment handed to us may contain personal data. We do not access,
        copy or use that data. Storage is wiped or physically destroyed using the method agreed for your job (such as
        certified software erasure, degaussing or shredding) before the equipment is reused or recycled, and the
        records we issue confirm what was done.
      </p>
      <p>
        Please back up anything you want to keep before handing equipment over. Once data has been erased or destroyed
        it cannot be recovered.
      </p>

      <h2 id="sharing">6. Who we share it with</h2>
      <p>We share personal data only where needed, with:</p>
      <ul>
        <li>
          <strong>Service providers who work for us:</strong> Google (Google Workspace, which stores our enquiry records
          in Google Sheets and sends enquiry notifications by email) and our website hosting provider. They may use the
          data only to provide their service to us.
        </li>
        <li>
          <strong>Google Maps:</strong> the office maps on this website are loaded from Google when you view them, and
          Google receives your IP address and browser information when they load.
        </li>
        <li>
          <strong>Authorities:</strong> regulators such as the Tamil Nadu Pollution Control Board, tax authorities, the
          police or courts, where the law requires it.
        </li>
        <li>
          <strong>A new owner:</strong> if our business is reorganised or sold, under the same protections.
        </li>
      </ul>
      <p>
        Messages you send by email or WhatsApp are also handled by those services under their own privacy policies.
        Links to other websites, including our social media pages, are governed by those websites&rsquo; policies.
      </p>

      <h2 id="cookies">7. Cookies and tracking</h2>
      <p>
        This website does not use analytics, advertising or social media tracking cookies. When an embedded Google Map
        loads, Google may set its own cookies under the{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Google Privacy Policy
        </a>
        . You can block or delete cookies in your browser settings, and the rest of the site will keep working.
      </p>

      <h2 id="retention">8. How long we keep it</h2>
      <p>
        We keep enquiry details for as long as we need them to respond to you and to follow up on your request. For
        customers, we keep service records, certificates and invoices for as long as Indian tax, company and e-waste
        laws require. When data is no longer needed, we delete it or make it anonymous.
      </p>

      <h2 id="security">9. How we protect it</h2>
      <p>
        We use reasonable security measures to protect personal data. The website is served over an encrypted (HTTPS)
        connection, enquiry records are stored in access-controlled accounts available only to our team, and form
        submissions are checked to stop spam and misuse. No system is completely secure, but if a breach affects your
        personal data we will tell you and the authorities as the law requires.
      </p>

      <h2 id="your-rights">10. Your rights</h2>
      <p>Under Indian data protection law, you can:</p>
      <ul>
        <li>ask for a summary of the personal data we hold about you and how we use it;</li>
        <li>ask us to correct, complete or update it;</li>
        <li>ask us to delete it, unless we have to keep it by law;</li>
        <li>withdraw your consent at any time (this does not affect anything we did before you withdrew it);</li>
        <li>nominate someone to exercise these rights for you if you die or become unable to;</li>
        <li>raise a grievance with us, as set out below.</li>
      </ul>
      <p>
        To use any of these rights, email <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>. We may need to confirm who you are before we act on a
        request.
      </p>

      <h2 id="children">11. Children</h2>
      <p>
        Our services are for adults and businesses. We do not knowingly collect personal data from anyone under 18. If
        you think a child has sent us their details, contact us and we will delete them.
      </p>

      <h2 id="transfers">12. Storage outside India</h2>
      <p>
        Our service providers, including Google, may store or process data on servers outside India. Where this
        happens, it is done as permitted by Indian law and with the provider&rsquo;s own security and contractual
        protections.
      </p>

      <h2 id="grievance">13. Grievance Officer</h2>
      <p>
        For any question or complaint about how we handle your personal data, contact our Grievance Officer. We will
        acknowledge your message and respond within the time required by law.
      </p>
      <address className="legal-card">
        <strong>Grievance Officer, {site.legalName}</strong>
        <br />
        {head.lines.join(" ")}
        <br />
        Email: <a href={`mailto:${site.email}`}>{site.email}</a> · Phone:{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>
      </address>
      <p>
        If you are not satisfied with our response, you can complain to the Data Protection Board of India.
      </p>

      <h2 id="changes">14. Changes to this policy</h2>
      <p>
        We may update this policy when our website or the law changes. The date at the top shows when it was last
        updated. Please also read our <Link href="/terms-of-use">Terms of Use</Link>.
      </p>
    </LegalPage>
  );
}
