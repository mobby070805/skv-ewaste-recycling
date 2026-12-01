import { HeaderClient } from "@/components/layout/HeaderClient";
import { getSettings, toContact } from "@/lib/settings";

/**
 * The site header. Loads the company details from the CMS and hands them to
 * the interactive header (menus, scroll state) in HeaderClient.tsx.
 */
export async function Header(props: { current?: string; enquiry?: string }) {
  const settings = await getSettings();
  return <HeaderClient {...props} contact={toContact(settings)} />;
}
