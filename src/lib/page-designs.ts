/**
 * Which design each shared section uses on each Chennai service page, so that
 * pages built from the same parts don't all look alike. Each page has its own
 * mix, and no section repeats the look of that page's own "page sections"
 * (a dark "band" Why never sits beside a dark "factors" section), and no page
 * has three "heading on the left, items on the right" sections in a row.
 *
 * - why:   tiles (text and photo beside 2-column tiles) · band (deep green, open columns) · list (heading beside a ruled list)
 * - steps: cards (three cards with arrows) · line (numbers joined by a line) · split (heading beside large-number rows)
 * - offer: grid (icon cards) · list (ruled two-column list) · split (heading beside the cards)
 */
export type SectionDesigns = {
  why: "tiles" | "band" | "list";
  steps: "cards" | "line" | "split";
  offer: "grid" | "list" | "split";
};

const defaultDesigns: SectionDesigns = { why: "tiles", steps: "cards", offer: "grid" };

const designs: Record<string, SectionDesigns> = {
  "e-waste-recycling-service": { why: "tiles", steps: "line", offer: "grid" },
  "corporate-e-waste-recycling-service": { why: "list", steps: "split", offer: "grid" },
  "hard-disk-degaussing-service": { why: "band", steps: "cards", offer: "list" },
  "office-demolition-service": { why: "list", steps: "line", offer: "split" },
  "computer-scrap-buyers": { why: "tiles", steps: "split", offer: "list" },
  "laptop-scrap-buyers": { why: "band", steps: "line", offer: "split" },
  "tv-recycling": { why: "list", steps: "cards", offer: "split" },
  "battery-recycling": { why: "band", steps: "line", offer: "grid" },
  "mobile-scrap-buyers": { why: "list", steps: "cards", offer: "list" },
  "ac-recycling": { why: "tiles", steps: "line", offer: "split" },
  "refrigerator-recycling": { why: "band", steps: "split", offer: "list" },
  "home-appliance-scrap-buyers": { why: "band", steps: "cards", offer: "split" },
  "printer-scrap-buyers": { why: "tiles", steps: "line", offer: "list" },
  "electrical-waste-recycling": { why: "list", steps: "cards", offer: "grid" },
  "pcb-scrap-buyers": { why: "band", steps: "split", offer: "grid" },
  "solar-panel-recycling": { why: "tiles", steps: "cards", offer: "split" },
  "it-asset-disposition": { why: "list", steps: "line", offer: "grid" },
  "server-networking-recycling": { why: "band", steps: "line", offer: "list" },
  "ups-battery-disposal": { why: "tiles", steps: "cards", offer: "grid" },
  "e-waste-recycling-certificate": { why: "list", steps: "line", offer: "list" },
  "blancco-data-erasure": { why: "tiles", steps: "split", offer: "grid" },
  "hard-disk-shredding": { why: "list", steps: "split", offer: "list" },
  "ssd-media-destruction": { why: "tiles", steps: "cards", offer: "list" },
  "workstation-dismantling": { why: "band", steps: "cards", offer: "grid" },
  "it-infrastructure-removal": { why: "band", steps: "split", offer: "split" },
  "office-relocation-clearance": { why: "tiles", steps: "split", offer: "split" },
  // Location pages
  "e-waste-recycling-in-ambattur": { why: "list", steps: "cards", offer: "grid" },
  "e-waste-recycling-in-tambaram": { why: "band", steps: "line", offer: "split" },
  "e-waste-recycling-in-adyar": { why: "tiles", steps: "split", offer: "list" },
  "e-waste-recycling-in-perungudi": { why: "list", steps: "line", offer: "split" },
  "e-waste-recycling-in-poonamallee": { why: "tiles", steps: "cards", offer: "split" },
  "e-waste-recycling-in-sriperumbudur": { why: "band", steps: "split", offer: "grid" },
  // Industry pages (/industries/<slug>)
  banks: { why: "list", steps: "split", offer: "split" },
  corporates: { why: "band", steps: "cards", offer: "list" },
  telecom: { why: "tiles", steps: "line", offer: "list" },
  government: { why: "band", steps: "split", offer: "grid" },
  manufacturing: { why: "tiles", steps: "cards", offer: "split" },
  // The certifications page (/certifications)
  certifications: { why: "list", steps: "line", offer: "grid" },
};

export const pageDesigns = (slug: string): SectionDesigns => designs[slug] ?? defaultDesigns;
