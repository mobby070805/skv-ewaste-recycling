import { LeadFormClient } from "@/components/ui/LeadFormClient";
import { getSettings, toContact } from "@/lib/settings";

/** The lead form, with the phone and WhatsApp details from the CMS for its error message. */
export async function LeadForm({
  defaultService,
  submitLabel,
  compact,
  quick,
}: {
  defaultService?: string;
  submitLabel?: string;
  compact?: boolean;
  quick?: boolean;
}) {
  const settings = await getSettings();
  return (
    <LeadFormClient defaultService={defaultService} submitLabel={submitLabel} compact={compact} quick={quick} contact={toContact(settings)} />
  );
}
