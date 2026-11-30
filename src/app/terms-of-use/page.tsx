import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/layout/LegalPage";
import { fullTitle } from "@/lib/seo";
import { offices, site } from "@/lib/site";

const page = "Terms of Use";
const description =
  "The terms that govern your use of the SKV E-Waste Recycling Pvt. Ltd. website, its content and its enquiry forms.";

export const metadata: Metadata = {
  title: page,
  description,
  alternates: { canonical: "/terms-of-use" },
  // Nested openGraph/twitter objects replace the root layout's, so repeat its fields.
  openGraph: {
    type: "website",
    url: "/terms-of-use",
    siteName: site.name,
    locale: "en_IN",
    title: fullTitle(page),
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: fullTitle(page), description, images: ["/og-image.jpg"] },
};

const UPDATED = "30 November 2026";

const sections: LegalSection[] = [
  { id: "acceptance", title: "Accepting these terms" },
  { id: "about", title: "About SKV and this website" },
  { id: "information", title: "Information on this website" },
  { id: "enquiries", title: "Enquiries, quotes and bookings" },
  { id: "equipment", title: "Equipment you hand over" },
  { id: "data", title: "Data on your devices" },
  { id: "records", title: "Certificates and records" },
  { id: "use", title: "Using this website" },
  { id: "ip", title: "Intellectual property" },
  { id: "images", title: "Images" },
  { id: "links", title: "Other websites" },
  { id: "liability", title: "Disclaimer and liability" },
  { id: "privacy", title: "Privacy" },
  { id: "law", title: "Governing law" },
  { id: "changes", title: "Changes to these terms" },
  { id: "contact", title: "Contact us" },
];

export default function TermsOfUse() {
  const head = offices[0];
  return (
    <LegalPage title={page} updated={UPDATED} sections={sections}>
      <p>
        These terms govern your use of skvewasterecycling.com, operated by {site.legalName} (&ldquo;SKV&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;). Please read them before using the website or sending us an enquiry.
      </p>

      <h2 id="acceptance">1. Accepting these terms</h2>
      <p>
        By using this website you agree to these terms and to our <Link href="/privacy-policy">Privacy Policy</Link>. If
        you do not agree, please do not use the website.
      </p>

      <h2 id="about">2. About SKV and this website</h2>
      <p>
        {site.legalName} collects, recycles and responsibly disposes of electronic waste and retired IT equipment, and
        provides related services such as data destruction, hard disk degaussing, IT asset recovery and IT office
        demolition. Our head office is at {head.lines.join(" ")}.
      </p>

      <h2 id="information">3. Information on this website</h2>
      <p>
        The content of this website is general information about our services. It is not an offer, a quotation or
        professional advice, and it does not create a contract. We work to keep it accurate and up to date, but
        services, coverage areas, certifications and other details can change.
      </p>

      <h2 id="enquiries">4. Enquiries, quotes and bookings</h2>
      <ul>
        <li>
          Sending an enquiry or booking request through this website, by phone, by email or on WhatsApp is a request
          for us to contact you. It is not a confirmed booking or a contract.
        </li>
        <li>
          Prices are confirmed only after we have inspected the items, on site or from photos you send. A quote states
          its price, scope and validity.
        </li>
        <li>
          Work goes ahead only when you accept our quote or sign a separate agreement. Those terms apply to the work,
          and they take priority over these website terms if the two differ.
        </li>
        <li>Please give us accurate details. We may decline or reschedule a request we cannot safely or lawfully carry out.</li>
      </ul>

      <h2 id="equipment">5. Equipment you hand over</h2>
      <p>Unless your agreement with us says otherwise, when you hand over equipment you confirm that:</p>
      <ul>
        <li>you own it, or you are authorised to dispose of it;</li>
        <li>
          you have told us about any hazardous items, such as damaged or swollen batteries, gas-filled appliances or
          broken screens, so we can handle them safely;
        </li>
        <li>
          the equipment can be reached safely for collection, and any access permissions at your premises have been
          arranged.
        </li>
      </ul>
      <p>
        Equipment is handled and recycled in line with India&rsquo;s E-Waste (Management) Rules and the conditions of
        our authorisations. Once equipment is collected for recycling, it cannot normally be returned.
      </p>

      <h2 id="data">6. Data on your devices</h2>
      <p>
        You are responsible for backing up any data you want to keep before handing equipment over. We erase or
        destroy storage using the method agreed for your job. Once data has been erased or destroyed it cannot be
        recovered. Please tell us in advance about any data-handling requirements your organisation has.
      </p>

      <h2 id="records">7. Certificates and records</h2>
      <p>
        Collection records, recycling certificates and data destruction certificates are issued as agreed for each job.
        They relate only to the equipment listed in them and to the work actually carried out.
      </p>

      <h2 id="use">8. Using this website</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the website for anything unlawful, or to send false, misleading or harmful information;</li>
        <li>submit forms automatically, send spam, or overload or disrupt the website;</li>
        <li>try to gain unauthorised access to the website, its servers or any connected system;</li>
        <li>copy large parts of the website, or scrape or collect data from it by automated means, without our permission.</li>
      </ul>

      <h2 id="ip">9. Intellectual property</h2>
      <p>
        The SKV name and logo, and the text, design and layout of this website, belong to {site.legalName} or are used
        under licence. You may view and print pages for your own use. You may not reproduce, publish or use them
        commercially without our written permission. Other names and certification marks shown on this website belong
        to their owners.
      </p>

      <h2 id="images">10. Images</h2>
      <p>
        Some photographs on this website are representative images used for illustration. They do not necessarily
        show SKV&rsquo;s own facilities, equipment, vehicles or staff.
      </p>

      <h2 id="links">11. Other websites</h2>
      <p>
        This website links to, and embeds content from, other services such as Google Maps, WhatsApp and social media
        sites. We do not control those services and are not responsible for their content or how they use your data.
        Their own terms and policies apply.
      </p>

      <h2 id="liability">12. Disclaimer and liability</h2>
      <p>
        This website is provided &ldquo;as is&rdquo;. We do not promise that it will always be available or free of errors.
        To the extent the law allows, SKV is not liable for any loss or damage arising from your use of, or reliance
        on, this website or its content. Liability for any services we provide is governed by the quote or agreement
        for those services. Nothing in these terms limits any liability that cannot be limited under Indian law.
      </p>

      <h2 id="privacy">13. Privacy</h2>
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we handle personal data you share through
        this website.
      </p>

      <h2 id="law">14. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Any dispute about them or this website is subject to the
        exclusive jurisdiction of the courts in Chennai, Tamil Nadu.
      </p>

      <h2 id="changes">15. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The date at the top shows when they were last updated. If you
        keep using the website after a change, you accept the updated terms.
      </p>

      <h2 id="contact">16. Contact us</h2>
      <address className="legal-card">
        <strong>{site.legalName}</strong>
        <br />
        {head.lines.join(" ")}
        <br />
        Email: <a href={`mailto:${site.email}`}>{site.email}</a> · Phone:{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>
      </address>
    </LegalPage>
  );
}
