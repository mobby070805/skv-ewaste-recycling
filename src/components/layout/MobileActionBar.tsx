import { MobileActionBarClient } from "@/components/layout/MobileActionBarClient";
import { getSettings, toContact } from "@/lib/settings";

/** Phones: floating call and WhatsApp buttons, with the numbers from the CMS. */
export async function MobileActionBar() {
  const settings = await getSettings();
  return <MobileActionBarClient contact={toContact(settings)} />;
}
