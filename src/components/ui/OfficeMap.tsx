import { OfficeMapClient } from "@/components/ui/OfficeMapClient";
import { getSettings } from "@/lib/settings";

/** Map of SKV's offices, from the CMS. */
export async function OfficeMap() {
  const { offices } = await getSettings();
  return <OfficeMapClient offices={offices} />;
}
