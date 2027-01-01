/**
 * Which blog guides belong with which page. This drives both directions: the
 * "From our blog" section on a page (components/blog/RelatedBlogs.tsx) and the
 * page links at the end of a guide (ExploreMore in GuideView.tsx).
 *
 * New guides and pages need no change here. Whatever is published in the CMS
 * is matched by subject, from its title and address (`topics` and shared words
 * below). `byPage` only fine-tunes the pages that existed when it was written:
 * their own section heading and the best order of guides.
 */
const price = "e-waste-price-guide";
const gold = "gold-recovery-from-e-waste";
const where = "where-to-recycle-old-electronics";
const what = "what-is-e-waste";
const process = "e-waste-recycling-process";
const certified = "certified-vs-informal-e-waste-recyclers";
const impact = "environmental-impact-of-e-waste";
const itad = "it-asset-disposition-guide";
const rules = "e-waste-management-rules-2022";
const data = "data-destruction-methods-compared";
const batteries = "where-to-recycle-batteries";
const crt = "crt-tv-disposal";
const tv = "how-to-dispose-old-tv";
const corporate = "corporate-e-waste-management-guide";
const tamil = "e-waste-in-tamil";
const future = "future-of-e-waste-recycling-india";
const laptop = "how-to-dispose-old-laptops-safely";

type Related = { heading: string; guides: string[] };
const on = (heading: string, ...guides: string[]): Related => ({ heading, guides });

const byPage: Record<string, Related> = {
  "/": on("New to e-waste? Start with these guides", what, corporate, price),
  "/services": on("How recycling works, and what it pays", process, price, certified),
  "/industries": on("Compliance and planning guides for organisations", corporate, rules, itad),
  "/about": on("Why responsible recycling matters", impact, certified, future),
  "/certifications": on("What certification protects you from", certified, rules, data),

  "/chennai/e-waste-recycling-service": on("Know your e-waste before pickup day", process, where, tamil),
  "/chennai/corporate-e-waste-recycling-service": on("Guides for your IT and compliance teams", corporate, rules, itad),
  "/chennai/hard-disk-degaussing-service": on("Degaussing, erasure or shredding?", data, itad, corporate),
  "/chennai/office-demolition-service": on("Plan the electronics before the demolition", corporate, itad, where),

  "/chennai/computer-scrap-buyers": on("What decides an old computer’s value", price, gold, where),
  "/chennai/laptop-scrap-buyers": on("Before you sell an old laptop", laptop, price, data, where),
  "/chennai/mobile-scrap-buyers": on("What’s inside an old phone", gold, price, where),
  "/chennai/tv-recycling": on("Before you part with an old TV", tv, crt, price),
  "/chennai/battery-recycling": on("Handling used batteries safely", batteries, impact, future),
  "/chennai/ac-recycling": on("What an old AC is worth, and what it can leak", price, impact, where),
  "/chennai/refrigerator-recycling": on("Why old fridges need careful handling", impact, process, where),
  "/chennai/home-appliance-scrap-buyers": on("Clearing out old appliances", where, tv, price),
  "/chennai/printer-scrap-buyers": on("Where old printers go next", where, process, price),
  "/chennai/electrical-waste-recycling": on("Cables and electricals, explained", what, process, impact),
  "/chennai/pcb-scrap-buyers": on("The metals inside circuit boards", gold, price, process),
  "/chennai/solar-panel-recycling": on("Where solar recycling is heading", future, rules, impact),
  "/chennai/it-asset-disposition": on("Plan your IT asset disposal", itad, data, corporate),
  "/chennai/server-networking-recycling": on("Retiring servers and network gear", itad, data, gold),
  "/chennai/ups-battery-disposal": on("UPS batteries: safety and the rules", batteries, rules, corporate),
  "/chennai/e-waste-recycling-certificate": on("The rules behind your certificate", rules, certified, corporate),
  "/chennai/blancco-data-erasure": on("When software erasure is the right choice", data, itad, rules),
  "/chennai/hard-disk-shredding": on("When a drive should be shredded", data, corporate, certified),
  "/chennai/ssd-media-destruction": on("Why SSDs need a different method", data, itad, process),
  "/chennai/workstation-dismantling": on("Retiring workstations in an orderly way", itad, corporate, process),
  "/chennai/it-infrastructure-removal": on("Before you decommission IT equipment", itad, rules, data),
  "/chennai/office-relocation-clearance": on("Moving office? Sort the old IT first", corporate, where, itad),

  "/chennai/e-waste-recycling-in-ambattur": on("E-waste reading for Ambattur’s factories and offices", rules, process, price),
  "/chennai/e-waste-recycling-in-tambaram": on("E-waste reading for Tambaram homes and shops", tamil, where, price),
  "/chennai/e-waste-recycling-in-adyar": on("E-waste reading for Adyar homes and institutions", where, tv, batteries),
  "/chennai/e-waste-recycling-in-perungudi": on("E-waste reading for Perungudi’s IT offices", itad, data, corporate),
  "/chennai/e-waste-recycling-in-poonamallee": on("E-waste reading for Poonamallee", tamil, what, price),
  "/chennai/e-waste-recycling-in-sriperumbudur": on("E-waste reading for Sriperumbudur’s plants", corporate, rules, gold),

  "/industries/banks": on("Data and compliance reading for banks", data, rules, itad),
  "/industries/corporates": on("E-waste planning for corporate teams", corporate, itad, certified),
  "/industries/telecom": on("Reading for telecom asset teams", gold, itad, batteries),
  "/industries/government": on("Rules and recyclers: reading for public offices", rules, certified, corporate),
  "/industries/data-centers": on("Decommissioning guides for data centres", itad, data, gold),
  "/industries/manufacturing": on("E-waste rules and recovery for manufacturers", rules, corporate, process),
};

type Named = { slug: string; title: string };

/** Subjects that count as the same thing even when the wording differs. */
const topics: RegExp[] = [
  /laptop|computer|desktop|monitor|macbook|\bpc\b/,
  /mobile|phone|tablet/,
  /\btvs?\b|television|monitor|\bcrt\b/,
  /batter|inverter|\bups\b/,
  /\bac\b|air condition|refrigerat|fridge|cooling/,
  /appliance|washing machine|microwave|geyser/,
  /printer|photocopier|scanner|toner/,
  /electrical|cable|wiring/,
  /\bpcb\b|circuit|gold|precious metal/,
  /solar/,
  /data (destruction|erasure|security|wip)|erasure|degauss|shredding|hard (disk|drive)|\bssd\b|blancco/,
  /\bitad\b|it asset|asset (disposition|disposal|recovery)|decommission|workstation|infrastructure|server|network|data cent|telecom|router/,
  /office|relocation|demolition|corporate|enterprise/,
  /\brules\b|compliance|\bepr\b|certificat|certified|government|audit/,
  /bank|financ|insurance/,
  /manufactur|industrial|factor(y|ies)/,
  /hospital|clinic|medical|healthcare/,
  /school|college|universit|education/,
];

/** Words found in most titles here, so sharing one says nothing about the subject. */
const common = new Set(
  "about after all and are best buyers buyer chennai complete compared disposal dispose does electronic electronics every explained from guide guides have how india indian into location mumbai need near old our recycle recyclers recycling safely scrap service services should special steps the their them this tips used waste what when where which why with your you".split(" "),
);

const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ");
const words = (text: string) => new Set(plain(text).split(" ").filter((w) => w.length > 3 && !common.has(w) && !/^\d+$/.test(w)));

/** How closely two titles are related: 3 for each telling word they share (an area, a product), 2 for each subject. */
function closeness(a: string, b: string): number {
  const [pa, pb, wa, wb] = [plain(a), plain(b), words(a), words(b)];
  return [...wa].filter((w) => wb.has(w)).length * 3 + topics.filter((t) => t.test(pa) && t.test(pb)).length * 2;
}

const known = new Set(Object.values(byPage).flatMap((r) => r.guides));
/** The main pages also take every new guide, whatever its subject, so none is left without a link. */
const generalPages = new Set(["/", "/services", "/chennai/e-waste-recycling-service"]);
const starters = [what, process, certified];

/**
 * The guides for one page, out of the published ones (newest first): three
 * cards, then further guides on the same subject. `name` is the page's short
 * name, e.g. "TV Recycling".
 */
export function relatedGuides<T extends Named>(path: string, name: string, published: T[]): { heading: string; cards: T[]; more: T[] } {
  const own = byPage[path];
  const about = `${path.split("/").pop() ?? ""} ${name}`;
  const pick = (slugs: string[]) => slugs.flatMap((slug) => published.find((g) => g.slug === slug) ?? []);
  const matched = (from: T[]) =>
    from
      .map((g) => ({ g, score: closeness(about, `${g.slug} ${g.title}`) }))
      .filter((m) => m.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((m) => m.g);

  let list: T[];
  if (own) {
    // A page listed above: the newest matching guide written since takes the third card, the rest follow.
    const fresh = published.filter((g) => !known.has(g.slug));
    const found = matched(fresh);
    if (generalPages.has(path)) found.push(...fresh.filter((g) => !found.includes(g)));
    const chosen = pick(own.guides);
    list = [...chosen.slice(0, 2), ...found.slice(0, 1), ...chosen.slice(2), ...found.slice(1)];
  } else {
    list = matched(published);
    for (const g of pick(starters)) if (list.length < 3 && !list.includes(g)) list.push(g);
  }
  return { heading: own?.heading ?? `Guides related to ${name}`, cards: list.slice(0, 3), more: list.slice(3, 9) };
}

/** The service and industry pages that link to a guide, so the guide can link back. `names` maps each page's path to its short name. */
export const pagesForGuide = (slug: string, published: Named[], names: ReadonlyMap<string, string>): { href: string; name: string }[] =>
  [...names].flatMap(([href, name]) => {
    const { cards, more } = relatedGuides(href, name, published);
    return [...cards, ...more].some((g) => g.slug === slug) ? [{ href, name }] : [];
  });
