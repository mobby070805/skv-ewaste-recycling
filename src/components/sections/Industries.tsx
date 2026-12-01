import { IndustriesClient } from "@/components/sections/IndustriesClient";
import { getSection } from "@/lib/page-content";

/** Industries we serve: the words come from the CMS; the interactive list is in IndustriesClient.tsx. */
export async function Industries() {
  return <IndustriesClient sec={await getSection("home", "home.industries")} />;
}
