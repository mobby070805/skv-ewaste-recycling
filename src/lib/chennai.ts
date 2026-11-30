/**
 * Data shared by every Chennai service page: branches, item categories,
 * industries and neighbourhood pages. Each page's own wording is written in
 * the CMS (lib/service-pages.ts).
 */

import type { IconKey } from "@/lib/pillar";
import { offices } from "@/lib/site";

export const chennaiPath = "/chennai/e-waste-recycling-service";
export const corporatePath = "/chennai/corporate-e-waste-recycling-service";
export const degaussingPath = "/chennai/hard-disk-degaussing-service";
export const demolitionPath = "/chennai/office-demolition-service";

type Branch = {
  label: string;
  area: string;
  lines: readonly string[];
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  mapQuery: string;
};

const office = (area: string): Branch => {
  const o = offices.find((x) => x.area === area);
  if (!o) throw new Error(`No office for ${area} in lib/site.ts`);
  return { ...o, label: o.area };
};

/** Chennai branches for "Our Branches in Chennai" (Ambattur is the head office). */
export const chennaiBranches: Branch[] = [
  { ...office("Ambattur"), label: "Ambattur (Head office)" },
  office("Arumbakkam"),
  office("TIDEL Park, Taramani"),
];

/**
 * Item categories. `path` is where each one's own page will live: its card
 * gets a VIEW DETAILS link once that path is in lib/pages.ts, and has none
 * until then.
 */
export const categories: { key: IconKey; title: string; body: string; path: string }[] = [
  { key: "computer", title: "Computer Scrap", body: "Desktops, CPUs, monitors and keyboards", path: "/chennai/computer-scrap" },
  { key: "laptop", title: "Laptop Scrap", body: "Working, dead or damaged laptops in any quantity", path: "/chennai/laptop-scrap" },
  { key: "tv", title: "TV Recycling", body: "LED, LCD and old CRT televisions", path: "/chennai/tv-recycling" },
  { key: "mobile", title: "Mobile & Tablet Scrap", body: "Phones, tablets and chargers", path: "/chennai/mobile-tablet-scrap" },
  { key: "battery", title: "Battery Recycling", body: "Lithium, lead-acid and power-bank batteries", path: "/chennai/battery-recycling" },
  { key: "ac", title: "AC Recycling", body: "Split and window ACs with safe gas recovery", path: "/chennai/ac-recycling" },
  { key: "fridge", title: "Refrigerator Recycling", body: "Single and double-door fridges and freezers", path: "/chennai/refrigerator-recycling" },
  { key: "washer", title: "Washing Machine & Appliances", body: "Washing machines, microwaves and mixers", path: "/chennai/washing-machine-appliance-recycling" },
  { key: "printer", title: "Printer Recycling", body: "Laser and inkjet printers, scanners and toner cartridges", path: "/chennai/printer-recycling" },
  { key: "electrical", title: "Electrical Waste & Cables", body: "Wires, cables, switchgear and tube lights", path: "/chennai/electrical-waste-cable-recycling" },
  { key: "pcb", title: "PCB & Components", body: "Circuit boards, motherboards and RAM", path: "/chennai/pcb-component-recycling" },
  { key: "solar", title: "Solar Panel Recycling", body: "Solar panels and inverters", path: "/chennai/solar-panel-recycling" },
];

export const industries: { key: IconKey; title: string; body: string }[] = [
  { key: "banks", title: "Banks", body: "Secure disposal with data destruction records" },
  { key: "corporates", title: "Corporates", body: "Bulk pickup of laptops, desktops and office IT" },
  { key: "telecom", title: "Telecom Industries", body: "Network equipment, tower batteries and cables" },
  { key: "government", title: "Government Offices", body: "Compliant disposal with audit-ready documents" },
  { key: "datacentres", title: "Data Centres", body: "Servers, storage, racks and UPS systems" },
  { key: "manufacturing", title: "Manufacturing", body: "Industrial electronics, control panels and cables" },
];

/**
 * Neighbourhood pages. An area appears in "Other Locations We Serve in
 * Chennai" only once its path is in lib/pages.ts; with none live, the whole
 * section is hidden.
 */
export const areas = [
  { name: "Tambaram", path: "/chennai/e-waste-recycling-tambaram" },
  { name: "Poonamallee", path: "/chennai/e-waste-recycling-poonamallee" },
  { name: "Perungudi", path: "/chennai/e-waste-recycling-perungudi" },
  { name: "Adyar", path: "/chennai/e-waste-recycling-adyar" },
  { name: "Ambattur", path: "/chennai/e-waste-recycling-ambattur" },
  { name: "Sriperumbudur", path: "/chennai/e-waste-recycling-sriperumbudur" },
] as const;
