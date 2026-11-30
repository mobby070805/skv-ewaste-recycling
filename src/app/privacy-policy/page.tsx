import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles information shared through this website.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This page explains how {site.legalName} (&ldquo;SKV&rdquo;) handles
        information in connection with this website.
      </p>
      <h2>Enquiries</h2>
      <p>
        When you book a pickup on this website, the details you enter (your
        name, phone number and, if you give them, the service you need and
        your location) are saved to
        SKV&rsquo;s enquiry records and emailed to our team so we can call you
        back. Information you share with us through the form, email, phone or
        WhatsApp is used only to respond to your enquiry and to provide the
        services you request.
      </p>
      <h2>Third-party services</h2>
      <p>
        Enquiry records are kept in Google Sheets, and booking notifications
        are sent by Google&rsquo;s email service, both operated by Google on
        SKV&rsquo;s behalf. The office map on our homepage is provided by
        Google Maps, which loads from Google when you view it. Messages sent by email or WhatsApp are handled by
        your chosen provider under that provider&rsquo;s own terms and
        privacy policy.
        Links to external websites, including our social media pages, are
        likewise governed by those sites&rsquo; policies.
      </p>
      <h2>Contact</h2>
      <p>
        For any question about your information, write to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>.
      </p>
    </LegalPage>
  );
}
