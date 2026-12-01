import { LeadFormClient } from "@/components/ui/LeadFormClient";
import { getSettings, toContact } from "@/lib/settings";

/** The lead form, with the phone and WhatsApp details from the CMS for its error message. */
export async function LeadForm({ defaultService }: { defaultService?: string }) {
  const settings = await getSettings();
  return <LeadFormClient defaultService={defaultService} contact={toContact(settings)} />;
}
