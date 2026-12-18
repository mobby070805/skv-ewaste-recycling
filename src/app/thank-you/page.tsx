import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { ThankYouView } from "@/components/thank-you/ThankYouView";

/** Where the site's lead forms land once sent. Not for search: noindex and out of the sitemap. */
export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <>
      {/* Not a menu page: no menu item is underlined. */}
      <Header current="/thank-you" />
      <ThankYouView />
      <Footer />
      <MobileActionBar />
    </>
  );
}
