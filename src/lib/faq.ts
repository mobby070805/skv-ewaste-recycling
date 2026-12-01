import { getSection } from "@/lib/page-content";
import { fillDetails, getSettings } from "@/lib/settings";

/**
 * Homepage FAQs, written in the CMS (Page "home", section "home.faq": each item's
 * title is the question and its text the answer). Every page's FAQ follows the
 * same pattern: four questions about SKV, then four questions people search
 * for. Placeholders such as {phone} or {founder} are filled from the site
 * settings. Also rendered as FAQPage structured data in app/page.tsx.
 */
export async function getHomeFaqs(): Promise<{ q: string; a: string }[]> {
  const [sec, settings] = await Promise.all([getSection("home", "home.faq"), getSettings()]);
  return sec.items.map((i) => ({ q: fillDetails(i.title, settings), a: fillDetails(i.body, settings) }));
}
