import type { Metadata } from "next";
import { ThankYouView } from "@/components/thank-you/ThankYouView";

/** Where the ad pages' forms land once sent, apart from /thank-you so Google Ads can count ad leads on their own. Noindex, out of the sitemap. */
export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
};

export default function AdsThankYouPage() {
  return <ThankYouView ads />;
}
