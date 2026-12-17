import type { StaticImageData } from "next/image";
import { adLandingBase, type AdRegion } from "@/lib/pages";

/** Hero art sets: office IT (corporate e-waste), drives and a degausser, or office furniture and fit-out (demolition). */
export type HeroArt = "devices" | "degaussing" | "demolition";
import ewasteToCash from "@/assets/images/lp-ewaste-to-cash.webp";
import warehouse from "@/assets/images/gallery-collection.webp";
import corporateBanner from "@/assets/images/lp-corporate-ewaste.webp";
import serverRacks from "@/assets/images/handle-servers.webp";
import degaussBanner from "@/assets/images/lp-hdd-degaussing.webp";
import openDrive from "@/assets/images/data-hdd-open.webp";
import demolitionBanner from "@/assets/images/lp-office-demolition.webp";
import emptyOffice from "@/assets/images/service-office.webp";
import itPark from "@/assets/images/ind-itpark.webp";
import hddDark from "@/assets/images/data-hdd-dark.webp";
import officeClearance from "@/assets/images/card-office-clearance.webp";
import tnCorporateBanner from "@/assets/images/lp-tn-corporate-ewaste.webp";
import tnDegaussBanner from "@/assets/images/lp-tn-hdd-degaussing.webp";
import tnDemolitionBanner from "@/assets/images/lp-tn-office-demolition.webp";

/**
 * Landing pages for paid ads, at /lp/<region>/<slug> (adLandingBase in
 * lib/pages.ts). One focused page per main service: no menu, no links away,
 * one form and call / WhatsApp buttons. Kept out of the sitemap and marked
 * noindex, so they never compete with the service pages in search.
 *
 * Certification marks and the key figures are shown as on the homepage's
 * phone layout (the client approved them for these pages); no Google or
 * Justdial logos.
 *
 * The e-waste page's hero image (old IT equipment traded for cash) was
 * supplied by the client, as were the banners on the other three pages.
 *
 * Wording is written for each page and is not shared with the service pages.
 */

export type LandingIcon =
  | "desktop"
  | "laptop"
  | "tv"
  | "mobile"
  | "battery"
  | "ac"
  | "fridge"
  | "washer"
  | "printer"
  | "plug"
  | "chip"
  | "solar"
  | "home"
  | "shop"
  | "office"
  | "search"
  | "tag"
  | "lock"
  | "shield"
  | "certified"
  | "warehouse"
  | "recycle"
  | "rupee"
  | "truck"
  | "server"
  | "router"
  | "rack"
  | "tower"
  | "magnet"
  | "erase"
  | "shred"
  | "document"
  | "calendar"
  | "layers"
  | "tools"
  | "bank"
  | "factory"
  | "government"
  | "users";

export type LandingPage = {
  /** Area the ads target: the folder under /lp/ (Chennai or all of Tamil Nadu). */
  region: AdRegion;
  slug: string;
  /** The main service the form preselects (lib/site.ts mainServices name). */
  service: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    /** H1 in two parts: the second is shown in green with a swoosh under it. */
    title: string;
    accent: string;
    intro: string;
    /** Hero picture; leave it out when the page uses drawn art instead. */
    image?: StaticImageData;
    /** Description of the hero picture or art, for screen readers. */
    imageAlt: string;
    /** Drawn, animated objects in place of a picture, matched to the service (HeroDevicesArt): the headline is centred between them. */
    art?: HeroArt;
    /**
     * A photo or designed banner in a rounded frame, rather than an
     * illustration on white: "cover" crops it to 4:3, "full" shows it whole
     * (for client artwork with words in it).
     */
    photo?: "cover" | "full";
    /** Three tiles under the image. */
    pillars: { icon: LandingIcon; title: string; sub: string }[];
    /** Main button (opens the quote pop-up) and the call button beside it; phones show the short labels. */
    cta: string;
    ctaShort: string;
    call: string;
    callShort: string;
    /** Header button label, when the short hero label is too long for it (defaults to ctaShort). */
    headerCta?: string;
    /** Drawn-art pages: a short trust line in a pill above the headline. */
    badge?: string;
    /** Drawn-art pages: three short promises shown with ticks under the buttons. */
    assurance?: string[];
  };
  form: { title: string; intro: string; submit: string; note: string };
  items: { title: string; intro: string; cta: string; list: { icon: LandingIcon; label: string }[] };
  audiences: { title: string; intro: string; list: { icon: LandingIcon; title: string; body: string }[] };
  /** Optional: the cities the page's ads target, shown as place tiles. The first (where the branches are) spans the full row. */
  cities?: { title: string; intro: string; list: { name: string; note: string }[]; cta: string };
  steps: { title: string; intro: string; cta: string; list: { title: string; body: string }[] };
  reasons: {
    title: string;
    intro: string;
    image: StaticImageData;
    imageAlt: string;
    list: { icon: LandingIcon; title: string; body: string }[];
  };
  faq: { title: string; list: { q: string; a: string }[] };
  closing: { title: string; body: string; cta: string };
  /** Opening line of a WhatsApp chat started from this page. */
  whatsappText: string;
};

export const landingPages: LandingPage[] = [
  {
    region: "chennai",
    slug: "e-waste-recycling-service",
    service: "E-Waste Recycling",
    metaTitle: "E-Waste Collected From Your Door, Chennai | Free Inspection | SKV",
    metaDescription:
      "Old computers, TVs, ACs or batteries to clear? SKV inspects for free, quotes before collection and recycles at an authorised facility. For households, shops and offices anywhere in Chennai.",
    hero: {
      title: "Your E-Waste Is Worth Money.",
      accent: "Sell It Today!",
      intro: "We collect, recycle and buy your e-waste with a secure, compliant and eco-friendly process.",
      image: ewasteToCash,
      imageAlt: "Old monitors, a laptop, a printer and network equipment, with arrows to a green rupee wallet and gold coins",
      pillars: [
        { icon: "recycle", title: "We Collect", sub: "Your E-Waste" },
        { icon: "shield", title: "Secure & Compliant", sub: "Recycling" },
        { icon: "rupee", title: "Pay You", sub: "for the Value" },
      ],
      cta: "Book Now",
      ctaShort: "Book Now",
      call: "Talk to Our Team",
      callShort: "Call Us",
    },
    form: {
      title: "Get your free quote",
      intro: "Leave your name and number. Our team calls you back to go over your items and the rate.",
      submit: "Get my free quote",
      note: "The inspection costs nothing. You decide once you’ve heard the price.",
    },
    items: {
      title: "If it has a plug or a battery, we collect it",
      intro: "A single appliance or a storeroom’s worth. Not sure an item qualifies? A quick photo on WhatsApp settles it.",
      cta: "Price my items",
      list: [
        { icon: "desktop", label: "Computers & monitors" },
        { icon: "laptop", label: "Laptops" },
        { icon: "tv", label: "LED, LCD & CRT TVs" },
        { icon: "mobile", label: "Phones & tablets" },
        { icon: "battery", label: "Batteries & power banks" },
        { icon: "ac", label: "Split & window ACs" },
        { icon: "fridge", label: "Fridges & freezers" },
        { icon: "washer", label: "Washing machines" },
        { icon: "printer", label: "Printers & cartridges" },
        { icon: "plug", label: "Cables & wiring" },
        { icon: "chip", label: "Circuit boards & RAM" },
        { icon: "solar", label: "Solar panels & inverters" },
      ],
    },
    audiences: {
      title: "One dead fridge or a whole floor of PCs",
      intro: "The same doorstep service, sized to whatever you’re clearing.",
      list: [
        {
          icon: "home",
          title: "Homes",
          body: "Moving house or clearing the loft? Even one broken appliance or a drawer of old chargers is worth a call.",
        },
        {
          icon: "shop",
          title: "Shops",
          body: "Electronics stores and repair counters can hand over faulty stock, returned units and spare parts in one go.",
        },
        {
          icon: "office",
          title: "Offices",
          body: "Desktops, printers and battery backups collected on a date you choose, with a certificate for your files.",
        },
      ],
    },
    steps: {
      title: "Cleared in three easy steps",
      intro: "One clear price, settled before our crew lifts a thing.",
      cta: "Start with a free quote",
      list: [
        {
          title: "Tell us what you have",
          body: "Use the form, ring us or send photos on WhatsApp, along with your area of Chennai.",
        },
        {
          title: "Hear the rate first",
          body: "We assess at your place or from the pictures, then confirm a figure per piece or per kilo. Nothing moves until you agree.",
        },
        {
          title: "We carry it all out",
          body: "Our crew packs and loads everything, it goes to our authorised facility for recycling, and your certificate follows.",
        },
      ],
    },
    reasons: {
      title: "Why Chennai trusts SKV with its e-waste",
      intro: "A licensed recycler with its own storage network, not a passing scrap cart.",
      image: warehouse,
      imageAlt: "Warehouse staff checking boxed appliances stacked on pallets",
      list: [
        { icon: "search", title: "Free assessment", body: "No fee to look at your items, in person or over photos." },
        { icon: "tag", title: "Upfront, fair rates", body: "A per-item or per-kilo figure you hear before anything is loaded." },
        { icon: "lock", title: "Your data stays private", body: "Any device that holds data gets erased or physically destroyed beforehand." },
        { icon: "shield", title: "Hazards handled right", body: "Battery packs moved with care; AC and fridge gas recovered, never vented." },
        { icon: "certified", title: "Licensed & certified", body: "Authorised by TNPCB; certified to ISO 14001, R2v3 and ISO 9001." },
        { icon: "warehouse", title: "Room for big lots", body: "15+ warehouses give a large clearance space to be stored and sorted." },
      ],
    },
    faq: {
      title: "Before you book",
      list: [
        {
          q: "Is the inspection really free?",
          a: "Yes. Assessing your items costs nothing, whether we visit or work from photos, and you only go ahead if the price suits you.",
        },
        {
          q: "Will you come for just one or two items?",
          a: "Yes. Households and small shops are welcome, even when there’s only a single appliance to collect.",
        },
        {
          q: "Do you pay for old electronics?",
          a: "When something still has resale or material worth, you’re paid for it. The amount is agreed before collection.",
        },
        {
          q: "Which parts of Chennai do you cover?",
          a: "The whole city and its edges, from Tambaram and Poonamallee to Adyar, Ambattur, Perungudi and Sriperumbudur.",
        },
        {
          q: "What happens to the data on my old devices?",
          a: "Phones, laptops and loose drives are cleared of data or destroyed ahead of recycling, so nothing personal leaves with them.",
        },
        {
          q: "Will I get proof that it was recycled?",
          a: "Yes. A recycling certificate is issued after each collection as your record of proper disposal.",
        },
      ],
    },
    closing: {
      title: "Ready to reclaim that space?",
      body: "Tell us what’s gathering dust and we’ll send you a price.",
      cta: "Get my free quote",
    },
    whatsappText: "Hello SKV, I saw your ad. Please share a free quote for collecting my e-waste in Chennai.",
  },
  {
    region: "chennai",
    slug: "corporate-e-waste-recycling-service",
    service: "Corporate E-Waste Recycling",
    metaTitle: "Bulk IT Disposal for Companies, Chennai | Data Destroyed | SKV",
    metaDescription:
      "Retiring laptops, desktops or servers? SKV collects from your offices, destroys the data on every drive, buys back working machines and hands over papers for your audit file.",
    hero: {
      title: "Retiring Office IT?",
      accent: "We Buy, Wipe & Recycle.",
      intro: "Bulk IT pickup across Chennai, every drive wiped or destroyed, papers for your audit.",
      image: corporateBanner,
      imageAlt: "Office monitors, laptops, servers, switches and a printer, with green arrows to a rupee wallet and gold coins",
      photo: "full",
      pillars: [
        { icon: "truck", title: "Bulk Pickup", sub: "From Every Site" },
        { icon: "lock", title: "Data Erased", sub: "Before Disposal" },
        { icon: "rupee", title: "Buyback", sub: "for Working Kit" },
      ],
      cta: "Request a Quote",
      ctaShort: "Book Now",
      call: "Speak to Our Team",
      callShort: "Call Us",
    },
    form: {
      title: "Get a corporate quote",
      intro: "Share a contact name and number. We’ll ring to note your device counts, office locations and preferred dates.",
      submit: "Request my quote",
      note: "Quoting is free and doesn’t commit you to a booking.",
    },
    items: {
      title: "Every kind of business IT, collected in bulk",
      intro: "A rough count per device type is enough to start. Exact numbers get confirmed at handover.",
      cta: "Quote my equipment",
      list: [
        { icon: "desktop", label: "Desktops & workstations" },
        { icon: "laptop", label: "Business laptops" },
        { icon: "server", label: "Servers & storage" },
        { icon: "router", label: "Switches & routers" },
        { icon: "rack", label: "Racks & cabinets" },
        { icon: "battery", label: "UPS & inverter batteries" },
        { icon: "printer", label: "Printers & copiers" },
        { icon: "tv", label: "Monitors & screens" },
        { icon: "mobile", label: "Company phones & tablets" },
        { icon: "chip", label: "Hard drives & SSDs" },
        { icon: "tower", label: "Telecom equipment" },
        { icon: "plug", label: "Cabling & accessories" },
      ],
    },
    audiences: {
      title: "Built for teams that answer to auditors",
      intro: "Whoever signs off the disposal gets a single partner and a clear paper trail.",
      list: [
        {
          icon: "office",
          title: "IT & corporate offices",
          body: "Laptop refresh cycles, retired desktops and spare stock cleared without pausing the working day.",
        },
        {
          icon: "bank",
          title: "Banks & finance",
          body: "Drives that held customer records are destroyed and documented, ready for any inspection.",
        },
        {
          icon: "factory",
          title: "Manufacturers",
          body: "Plant PCs, control-room screens and backup batteries removed along with the admin block’s IT.",
        },
      ],
    },
    steps: {
      title: "From asset list to certificate in three steps",
      intro: "Scope and price are fixed with you before a single device is collected.",
      cta: "Plan my IT disposal",
      list: [
        {
          title: "Send your inventory",
          body: "Device types, rough quantities and the office addresses involved, by form, phone or WhatsApp.",
        },
        {
          title: "Approve the plan",
          body: "We set out the data method for each device, the pickup dates and the price. Work begins once you sign off.",
        },
        {
          title: "Handover and paperwork",
          body: "Our crew loads and transports it all, usable machines go to buyback, and the remainder is recycled with records issued.",
        },
      ],
    },
    reasons: {
      title: "Why Chennai companies pick SKV for IT disposal",
      intro: "An authorised recycler that runs the data work, the logistics and the documents itself.",
      image: serverRacks,
      imageAlt: "Server racks with network switches and orange patch cables in a data room",
      list: [
        { icon: "erase", title: "Blancco wipes", body: "Machines headed for reuse are erased with Blancco, and each gets its own report." },
        { icon: "shred", title: "Degauss or shred", body: "Drives being retired are degaussed or physically shredded instead." },
        { icon: "users", title: "One coordinator", body: "A single contact schedules every site, vehicle and loading crew." },
        { icon: "document", title: "Audit-ready files", body: "Certificates and handover lists that slot straight into your compliance records." },
        { icon: "certified", title: "Credentials on file", body: "TNPCB-authorised collector holding R2v3 plus both ISO 9001 and ISO 14001." },
        { icon: "warehouse", title: "Room for big refreshes", body: "More than 15 warehouses keep large lots secure until they are processed." },
      ],
    },
    faq: {
      title: "Questions from IT and admin teams",
      list: [
        {
          q: "Can you collect from several offices?",
          a: "Yes. Our Ambattur, Arumbakkam and Taramani branches schedule pickups for every site on your list.",
        },
        {
          q: "Do you pay for old company laptops?",
          a: "Machines that can still be used are wiped and offered for buyback, and you hear what they’re worth before anything is taken.",
        },
        {
          q: "How is the data on our devices destroyed?",
          a: "Devices going back into use get a Blancco wipe with an individual report; drives being retired are degaussed or shredded.",
        },
        {
          q: "What documents do we receive afterwards?",
          a: "A recycling certificate for the pickup, a Blancco report per erased device and destruction records for retired drives.",
        },
        {
          q: "Will the collection disrupt our staff?",
          a: "No. Dates are agreed with you in advance, and floors can be cleared one at a time while people carry on working.",
        },
        {
          q: "Are you authorised to take company e-waste?",
          a: "Yes. SKV is a TNPCB-authorised collector, so handing bulk IT to us gives you the authorised-handler record India’s e-waste rules call for.",
        },
      ],
    },
    closing: {
      title: "Clearing out old IT this quarter?",
      body: "Send your device list and you’ll get a pickup plan and a price in return.",
      cta: "Request my quote",
    },
    whatsappText: "Hello SKV, I saw your ad. We have office IT equipment to dispose of in Chennai. Please share a quote.",
  },
  {
    region: "chennai",
    slug: "hard-disk-degaussing-service",
    service: "Hard Disk Degaussing",
    metaTitle: "Hard Drive Degaussing in Chennai | Documented Data Destruction | SKV",
    metaDescription:
      "Old hard drives still hold your data. SKV degausses them so nothing can be recovered, checks each one against your list and gives you a written record of destruction.",
    hero: {
      title: "Old Hard Drives Hold Your Data.",
      accent: "Destroy It for Good.",
      intro: "We degauss retired drives so no file can be recovered, then give you written proof.",
      image: degaussBanner,
      imageAlt: "Hard drive going into a degaussing machine beside a stack of drives and a sign reading data permanently destroyed",
      photo: "full",
      pillars: [
        { icon: "magnet", title: "Degaussed", sub: "Beyond Recovery" },
        { icon: "search", title: "Checked", sub: "Against Your List" },
        { icon: "document", title: "Proof", sub: "on Paper" },
      ],
      cta: "Book Degaussing",
      ctaShort: "Book Now",
      call: "Ask an Expert",
      callShort: "Call Us",
    },
    form: {
      title: "Book your degaussing",
      intro: "Give us a name and number. We’ll call to ask how many drives you have and where they’re kept.",
      submit: "Book degaussing",
      note: "The quote is free. Collection is arranged only after you approve it.",
    },
    items: {
      title: "Drives and media we make unreadable",
      intro: "Loose or still fitted, working or long dead. SSDs aren’t magnetic, so those are erased or shredded instead.",
      cta: "Quote my drives",
      list: [
        { icon: "desktop", label: "Desktop & laptop drives" },
        { icon: "server", label: "Server & NAS drives" },
        { icon: "chip", label: "External backup drives" },
        { icon: "layers", label: "Backup tapes" },
        { icon: "printer", label: "Copier & printer disks" },
        { icon: "magnet", label: "Failed or dead disks" },
      ],
    },
    audiences: {
      title: "When a drive must never be read again",
      intro: "For anyone holding records they are bound to protect.",
      list: [
        {
          icon: "bank",
          title: "Banks & insurers",
          body: "Account and transaction data on retired branch PCs and servers, destroyed with a record for compliance.",
        },
        {
          icon: "office",
          title: "IT & back offices",
          body: "Batches of disks pulled during a laptop refresh or a server swap, handled in one collection.",
        },
        {
          icon: "government",
          title: "Public offices",
          body: "Departments that need disposal they can prove, with every drive matched to its serial number.",
        },
      ],
    },
    steps: {
      title: "Degaussed and documented in three steps",
      intro: "Each drive is tracked from your desk to the degausser.",
      cta: "Book my degaussing",
      list: [
        {
          title: "Count your drives",
          body: "Tell us the rough number, the drive types and the site, through the form, a call or WhatsApp.",
        },
        {
          title: "We verify and collect",
          body: "Serials get checked against your list, then the batch travels under secure handling.",
        },
        {
          title: "Erased, recorded, recycled",
          body: "Every drive passes through the degausser, the destruction is written up, and the spent shells are recycled.",
        },
      ],
    },
    reasons: {
      title: "Why Chennai trusts SKV to destroy drive data",
      intro: "A certified recycler running a documented chain, not a scrap dealer with a magnet.",
      image: openDrive,
      imageAlt: "Opened hard disk showing its silver platter and read arm",
      list: [
        { icon: "magnet", title: "Stronger than the drive", body: "A powerful magnetic pulse scrambles what’s stored, leaving recovery software nothing to find." },
        { icon: "plug", title: "No power needed", body: "The disk doesn’t have to spin up, so damaged and failed drives are covered too." },
        { icon: "search", title: "Nothing goes missing", body: "Counts and serial numbers are reconciled with your asset list first." },
        { icon: "document", title: "Records for auditors", body: "A written record of each batch shows the data was destroyed." },
        { icon: "shred", title: "SSDs handled too", body: "Flash storage a magnet can’t touch gets certified erasure or shredding." },
        { icon: "certified", title: "Certified recycler", body: "R2v3, a standard that covers data security, alongside ISO and TNPCB approval." },
      ],
    },
    faq: {
      title: "Degaussing questions, answered",
      list: [
        {
          q: "Can the data come back after degaussing?",
          a: "No. The field wipes out the magnetic patterns your files were written in, so recovery tools are left with nothing to read.",
        },
        {
          q: "Will the drive still work afterwards?",
          a: "Usually not, as its factory tracks are wiped too. To reuse a drive, ask for certified software erasure instead.",
        },
        {
          q: "Do broken drives need to power on?",
          a: "No. Degaussing works on a disk that won’t start, so dead drives can go in the same batch.",
        },
        {
          q: "Can you degauss SSDs?",
          a: "SSDs keep data on chips rather than magnetic platters, so we destroy them by certified erasure or shredding.",
        },
        {
          q: "What proof do we get?",
          a: "Every batch is written up, so your compliance team holds evidence of destruction. Mention any format you need when booking.",
        },
        {
          q: "What happens to the drives afterwards?",
          a: "They’re taken apart, and their metal and components are recycled through our authorised channel.",
        },
      ],
    },
    closing: {
      title: "Got a box of old drives in a cupboard?",
      body: "Tell us how many and we’ll arrange a documented destruction.",
      cta: "Book my degaussing",
    },
    whatsappText: "Hello SKV, I saw your ad. We have hard drives to degauss in Chennai. Please share a quote.",
  },
  {
    region: "chennai",
    slug: "office-demolition-service",
    service: "Office Demolition",
    metaTitle: "Office Clearance & IT Demolition, Chennai | One Crew | SKV",
    metaDescription:
      "Vacating an office? SKV strips out desks, partitions, ceilings, cabling and server rooms, wipes or destroys each drive and recycles the IT, scheduled around your move.",
    hero: {
      title: "Moving Out of Your Office?",
      accent: "We Clear Every Floor.",
      intro: "Furniture, interiors, cabling and IT cleared by one crew, with no data left on any drive.",
      image: demolitionBanner,
      imageAlt: "Workers in hard hats tearing down office partitions beside a pile of old computers and a green recycling bin",
      photo: "full",
      pillars: [
        { icon: "tools", title: "Full Strip-Out", sub: "Interiors & IT" },
        { icon: "lock", title: "Drives Wiped", sub: "or Destroyed" },
        { icon: "calendar", title: "On Your Dates", sub: "Before Handover" },
      ],
      cta: "Plan My Clearance",
      ctaShort: "Book Now",
      call: "Call Our Team",
      callShort: "Call Us",
    },
    form: {
      title: "Plan your office clearance",
      intro: "Leave your details and we’ll phone to discuss the address, the space and your handover date.",
      submit: "Plan my clearance",
      note: "Scoping the job is free, and you approve the plan before we start.",
    },
    items: {
      title: "Everything between the floor and the ceiling",
      intro: "Part of a floor or the entire building, taken out in a single coordinated job.",
      cta: "Quote my clearance",
      list: [
        { icon: "desktop", label: "Workstations & desks" },
        { icon: "office", label: "Cabins & glass partitions" },
        { icon: "layers", label: "False ceiling grids" },
        { icon: "tools", label: "Raised floors & carpet tiles" },
        { icon: "plug", label: "Data & power cabling" },
        { icon: "rack", label: "Server racks" },
        { icon: "battery", label: "UPS & battery backups" },
        { icon: "router", label: "Switches & routers" },
        { icon: "printer", label: "Printers & copiers" },
        { icon: "tv", label: "Monitors & screens" },
        { icon: "laptop", label: "PCs & laptops" },
        { icon: "chip", label: "Drives & storage media" },
      ],
    },
    audiences: {
      title: "Offices we empty across Chennai",
      intro: "Whether it’s a small branch or several floors of a tech park.",
      list: [
        {
          icon: "office",
          title: "Companies relocating",
          body: "Floors handed back after a move or merger, stripped to a bare shell on schedule.",
        },
        {
          icon: "bank",
          title: "Bank branches closing",
          body: "Counters, cabins and the branch’s IT removed, with customer data destroyed first.",
        },
        {
          icon: "server",
          title: "Server room shutdowns",
          body: "Racks, UPS units and network wiring unplugged and hauled out during the same visit.",
        },
      ],
    },
    steps: {
      title: "How we empty your office in three steps",
      intro: "Worked back from your handover date, so nothing is left to the last day.",
      cta: "Plan my clearance",
      list: [
        {
          title: "Describe the space",
          body: "Share the address, the approximate floor area and what must go. The form, WhatsApp or a phone call all work.",
        },
        {
          title: "Fix scope and dates",
          body: "We agree what comes out, the method for each drive and a phased schedule that fits your move.",
        },
        {
          title: "Strip, clear, recycle",
          body: "The crew dismantles the fit-out, removes the debris and sends the IT for recycling or buyback.",
        },
      ],
    },
    reasons: {
      title: "Why Chennai offices hire SKV to clear out",
      intro: "One contractor for the dismantling and the technology, instead of three to coordinate.",
      image: emptyOffice,
      imageAlt: "Cleared office floor with tall windows and a single meeting table",
      list: [
        { icon: "tools", title: "One crew, one plan", body: "Walls, ceilings and flooring go out with the PCs and servers, on a single schedule." },
        { icon: "lock", title: "Data dealt with", body: "Any drive found in a desk or rack is wiped or destroyed before the IT leaves." },
        { icon: "calendar", title: "Phased around your move", body: "Teams keep working until their area is empty, then that area is cleared." },
        { icon: "recycle", title: "Responsible disposal", body: "Rubble leaves for green disposal, while electronics go to authorised recycling." },
        { icon: "rupee", title: "Value from working kit", body: "Computers with resale value can go to buyback after a full wipe." },
        { icon: "certified", title: "Licensed for e-waste", body: "A TNPCB-authorised collector, certified to R2v3 and ISO standards." },
      ],
    },
    faq: {
      title: "Before you book an office clearance",
      list: [
        {
          q: "Can you clear the office while staff are still there?",
          a: "Yes. The work is phased, so each area is cleared once its team has moved out.",
        },
        {
          q: "Do you remove raised floors and cabling?",
          a: "Yes. Floor panels, carpet tiles, cable trays and the wiring underneath all come out with the rest of the fit-out.",
        },
        {
          q: "What happens to the computers left behind?",
          a: "We wipe or destroy the drives first. Usable machines can then go to buyback, and the rest is recycled through an authorised process.",
        },
        {
          q: "Do you work in tech parks?",
          a: "Yes, along with multi-tenant blocks and standalone buildings. We even run a branch inside TIDEL Park, Taramani.",
        },
        {
          q: "Can you take out a server room?",
          a: "Yes. Racks, UPS units, switches and their cabling are disconnected and removed in the same job.",
        },
        {
          q: "When should we get in touch?",
          a: "Once your handover date is fixed, so the work can be planned backwards from that day.",
        },
      ],
    },
    closing: {
      title: "Handover date coming up?",
      body: "Tell us about the space and we’ll plan the clearance around it.",
      cta: "Plan my clearance",
    },
    whatsappText: "Hello SKV, I saw your ad. Please share a quote to clear our office in Chennai.",
  },  {
    region: "tamilnadu",
    slug: "e-waste-recycling",
    service: "E-Waste Recycling",
    metaTitle: "E-Waste Recycling in Tamil Nadu | Doorstep Pickup, Fair Rates | SKV",
    metaDescription:
      "Old computers, TVs, ACs, fridges or batteries to clear anywhere in Tamil Nadu? SKV prices them before pickup, pays for what has value and recycles through a TNPCB-authorised facility.",
    hero: {
      title: "Sell Your E-Waste.",
      accent: "Across Tamil Nadu.",
      intro: "We collect, recycle and pay for old electronics from every kind of home, shop and office in the state.",
      image: ewasteToCash,
      imageAlt: "Old monitors, a laptop, a printer and network equipment, with arrows to a green rupee wallet and gold coins",
      pillars: [
        { icon: "recycle", title: "We Collect", sub: "Across the State" },
        { icon: "shield", title: "Safe Recycling", sub: "Licensed Facility" },
        { icon: "rupee", title: "We Pay", sub: "For Old Electronics" },
      ],
      cta: "Book Now",
      ctaShort: "Book Now",
      call: "Talk to Our Team",
      callShort: "Call Us",
    },
    form: {
      title: "Get a free quote for your town",
      intro: "Share your name and phone number; we’ll call to note your town, your items and a pickup date.",
      submit: "Get my free quote",
      note: "Hearing the price costs nothing, and you’re free to say no.",
    },
    items: {
      title: "Household and office e-waste we take, anywhere in the state",
      intro: "From one broken appliance to a godown of old stock. Unsure about an item? Send a photo on WhatsApp.",
      cta: "Price my e-waste",
      list: [
        { icon: "desktop", label: "Desktops & monitors" },
        { icon: "laptop", label: "Laptops & notebooks" },
        { icon: "tv", label: "TVs of every type" },
        { icon: "mobile", label: "Mobiles & tablets" },
        { icon: "battery", label: "Batteries & inverters" },
        { icon: "ac", label: "Air conditioners" },
        { icon: "fridge", label: "Fridges & deep freezers" },
        { icon: "washer", label: "Washing machines" },
        { icon: "printer", label: "Printers & copiers" },
        { icon: "plug", label: "Wires & cables" },
        { icon: "chip", label: "Circuit boards & chips" },
        { icon: "solar", label: "Solar panels" },
      ],
    },
    audiences: {
      title: "For households, shops and offices across Tamil Nadu",
      intro: "The same doorstep service in every city, scaled to the size of the clear-out.",
      list: [
        {
          icon: "home",
          title: "Homes",
          body: "Shifting house, a loft of old gadgets or one dead washing machine: all worth a call.",
        },
        {
          icon: "shop",
          title: "Shops & service centres",
          body: "Repair counters and showrooms can clear faulty stock, returns and spare parts together.",
        },
        {
          icon: "office",
          title: "Offices & institutions",
          body: "Computers, printers and UPS units taken away on your date, with a recycling certificate to file.",
        },
      ],
    },
    cities: {
      title: "Towns and cities we collect from in Tamil Nadu",
      intro: "Run from our Chennai branches, with collections planned around each city’s lots.",
      list: [
        { name: "Chennai", note: "Home of our Ambattur, Arumbakkam and Taramani branches" },
        { name: "Coimbatore", note: "Homes, shops and industry" },
        { name: "Madurai", note: "Households, shops and offices" },
        { name: "Trichy", note: "Offices and businesses" },
        { name: "Hosur", note: "Factories and offices" },
        { name: "Salem", note: "Shops and industrial units" },
        { name: "Tirunelveli", note: "Offices and institutions" },
        { name: "Vellore", note: "Colleges and offices" },
        { name: "Erode", note: "Businesses and mills" },
      ],
      cta: "Check pickup for my area",
    },
    steps: {
      title: "Sold and cleared in three steps",
      intro: "The price comes first; the loading only after you say yes.",
      cta: "Get my free price",
      list: [
        {
          title: "Send us the details",
          body: "Fill in the form, call, or WhatsApp photos of your items along with your town.",
        },
        {
          title: "Agree the price",
          body: "We assess from the photos or on site and quote per item or per kilo. You decide before anything moves.",
        },
        {
          title: "Collected and recycled",
          body: "Our team does the loading, the items are recycled at our licensed facility, and a recycling certificate reaches you.",
        },
      ],
    },
    reasons: {
      title: "Why Tamil Nadu chooses SKV for e-waste recycling",
      intro: "A TNPCB-authorised recycler with its own warehouses and crews, not a roadside scrap buyer.",
      image: warehouse,
      imageAlt: "Warehouse staff checking boxed appliances stacked on pallets",
      list: [
        { icon: "search", title: "No-cost assessment", body: "We look over your items from photos or in person without charging." },
        { icon: "tag", title: "Price before pickup", body: "You hear a per-piece or per-kilo rate and agree it before loading." },
        { icon: "lock", title: "Data wiped or destroyed", body: "Phones, laptops and drives are cleared or destroyed before recycling." },
        { icon: "shield", title: "Safe handling", body: "Batteries packed with care; refrigerant from ACs and fridges recovered, not released." },
        { icon: "certified", title: "Licensed recycler", body: "TNPCB authorisation, plus ISO 9001:2015, R2v3 and ISO 14001 certificates." },
        { icon: "warehouse", title: "Space for big lots", body: "More than 15 warehouses to hold and sort large clear-outs." },
      ],
    },
    faq: {
      title: "What people in Tamil Nadu ask before booking",
      list: [
        {
          q: "Which towns in Tamil Nadu do you cover?",
          a: "Chennai and its suburbs, plus cities such as Coimbatore, Madurai, Trichy, Hosur and Salem by arrangement. Mention your town in your enquiry.",
        },
        {
          q: "Is it worth booking for just a few items?",
          a: "In Chennai, yes, even for a single appliance. Elsewhere in the state, share your list and we’ll say how and when it can be picked up.",
        },
        {
          q: "What rate will I get for my old electronics?",
          a: "It depends on the item, its condition and its weight. You get a per-piece or per-kilo price, and the amount is fixed before collection.",
        },
        {
          q: "Is the quote free?",
          a: "Yes. Pricing your items costs nothing, and there’s no obligation to go ahead.",
        },
        {
          q: "Is my data safe when I hand over old phones and laptops?",
          a: "Yes. The data on phones, laptops and drives is wiped, or the storage destroyed, before anything is recycled.",
        },
        {
          q: "Do I get a recycling certificate?",
          a: "Yes. Each collection is followed by a certificate confirming the items went through an authorised facility.",
        },
      ],
    },
    closing: {
      title: "Old electronics anywhere in Tamil Nadu?",
      body: "Tell us your town and what you’re clearing, and we’ll send a price back.",
      cta: "Get my free quote",
    },
    whatsappText: "Hello SKV, I saw your ad. Please share a quote for collecting my e-waste in Tamil Nadu.",
  },
  {
    region: "tamilnadu",
    slug: "corporate-e-waste",
    service: "Corporate E-Waste Recycling",
    metaTitle: "Corporate E-Waste Recycling in Tamil Nadu | Authorised Recycler | SKV",
    metaDescription:
      "Corporate e-waste management across Tamil Nadu: bulk e-waste disposal, IT asset disposal, server scrap and data centre decommissioning, with an e-waste disposal certificate for your company.",
    hero: {
      title: "Old IT? Get Paid.",
      accent: "Across Tamil Nadu.",
      intro: "We collect old computers, laptops, servers and electronic equipment across Tamil Nadu and pay you for their recoverable value.",
      image: tnCorporateBanner,
      photo: "full",
      imageAlt: "Office monitors, laptops, servers, network switches and a printer beside a green recycling symbol, with bulk pickup, secure and compliant, and environmentally safe listed",
      pillars: [
        { icon: "truck", title: "Bulk Pickup", sub: "Statewide" },
        { icon: "lock", title: "Drives Wiped", sub: "or Shredded" },
        { icon: "rupee", title: "Paid For", sub: "Usable Kit" },
      ],
      cta: "Get My Price →",
      ctaShort: "Get My Price →",
      headerCta: "Get My Price",
      call: "Call Our Team",
      callShort: "Call Us",
    },
    form: {
      title: "Request a pickup quote",
      intro: "Give us your name and number. We’ll phone to note your city, device counts and dates.",
      submit: "Get my quote",
      note: "There’s no charge for the quote and no obligation to book.",
    },
    items: {
      title: "Bulk e-waste disposal for every kind of company IT",
      intro: "We recycle and we buy IT scrap too. Approximate numbers per item type are fine; final counts are checked at pickup.",
      cta: "Price my IT",
      list: [
        { icon: "laptop", label: "Laptops in bulk" },
        { icon: "desktop", label: "Desktop PCs" },
        { icon: "tv", label: "Monitors" },
        { icon: "server", label: "Server scrap" },
        { icon: "chip", label: "Storage drives" },
        { icon: "router", label: "Network switches" },
        { icon: "rack", label: "Server racks" },
        { icon: "battery", label: "UPS batteries" },
        { icon: "printer", label: "Printers & scanners" },
        { icon: "mobile", label: "Phones & tablets" },
        { icon: "tower", label: "Telecom hardware" },
        { icon: "plug", label: "Cables & chargers" },
      ],
    },
    audiences: {
      title: "Corporate e-waste management for every workplace",
      intro: "One team plans the collections, wherever your sites are.",
      list: [
        {
          icon: "office",
          title: "IT parks & offices",
          body: "Office e-waste collection for refresh cycles, returned staff laptops and desk clear-outs.",
        },
        {
          icon: "server",
          title: "Data centres",
          body: "Data centre decommissioning: servers, storage and racks removed, with every drive destroyed.",
        },
        {
          icon: "factory",
          title: "Banks & factories",
          body: "Branch IT, plant PCs, control panels and backup batteries cleared and documented.",
        },
      ],
    },
    cities: {
      title: "Corporate e-waste pickups in these Tamil Nadu cities",
      intro: "Bulk collections are planned from Chennai for companies across the state’s IT and industrial hubs.",
      list: [
        { name: "Chennai", note: "Our branches: Ambattur, Arumbakkam and TIDEL Park, Taramani" },
        { name: "Coimbatore", note: "IT parks and manufacturers" },
        { name: "Madurai", note: "IT parks and regional offices" },
        { name: "Trichy", note: "Tech offices and industry" },
        { name: "Hosur", note: "Electronics and auto plants" },
        { name: "Salem", note: "Offices and industrial units" },
        { name: "Tirunelveli", note: "IT park and branch offices" },
        { name: "Vellore", note: "Campuses and corporate offices" },
        { name: "Erode", note: "Textile and process industry" },
      ],
      cta: "Check pickup for my city",
    },
    steps: {
      title: "Three steps, whichever city you’re in",
      intro: "Price and plan are settled before collection day.",
      cta: "Plan my pickup",
      list: [
        {
          title: "Share city and devices",
          body: "Tell us where the equipment is and roughly what it includes. Use the form, phone us or message on WhatsApp.",
        },
        {
          title: "Get the plan and price",
          body: "We agree how each device’s data is handled, a collection date and the value of anything reusable.",
        },
        {
          title: "Collected and certified",
          body: "Our crew does the loading. Working machines are bought back, the remainder is recycled, and your records follow.",
        },
      ],
    },
    reasons: {
      title: "Why companies pick SKV among authorised e-waste recyclers in Tamil Nadu",
      intro: "An e-waste recycling company in Chennai offering e-waste management services from data destruction to the final paperwork.",
      image: itPark,
      imageAlt: "Modern office campus with glass buildings beside a landscaped pond",
      list: [
        { icon: "erase", title: "Certified erasure", body: "Blancco wipes for machines that will be reused, each logged on its own report." },
        { icon: "magnet", title: "Physical destruction", body: "Drives that won’t be reused are degaussed or shredded." },
        { icon: "tag", title: "IT asset disposal with buyback", body: "Usable laptops, desktops and servers earn money back after the wipe." },
        { icon: "document", title: "Disposal certificate", body: "An e-waste disposal certificate for your company after every collection." },
        { icon: "certified", title: "Licensed in Tamil Nadu", body: "Authorised by TNPCB, the state’s pollution control board, and R2v3 certified." },
        { icon: "warehouse", title: "Storage for large lots", body: "Over 15 warehouses keep bulk collections secure until processing." },
      ],
    },
    faq: {
      title: "Questions from companies across Tamil Nadu",
      list: [
        {
          q: "Do you collect outside Chennai?",
          a: "Yes. Bulk pickups are arranged for companies in Coimbatore, Madurai, Trichy, Hosur, Salem and other Tamil Nadu cities. Mention your city when you ask for a quote.",
        },
        {
          q: "Are you an IT asset disposal company or IT scrap buyers?",
          a: "Both. Working machines are wiped and bought back, and non-working computers and server scrap are priced per piece or per kilo before they’re recycled.",
        },
        {
          q: "Do you buy computer scrap in Chennai?",
          a: "Yes. Our Chennai branches collect computer, laptop and server scrap from offices across the city, with the price agreed before pickup.",
        },
        {
          q: "Can one quote cover offices in several cities?",
          a: "Yes. List every site and the collections are planned together, with one contact keeping the schedule.",
        },
        {
          q: "How is our data destroyed?",
          a: "Reusable devices are erased with Blancco and logged one by one; drives headed for disposal are degaussed or shredded.",
        },
        {
          q: "Do you give an e-waste disposal certificate for companies?",
          a: "Yes. A recycling certificate covers each collection, alongside erasure and destruction records for the drives.",
        },
        {
          q: "Can your records support our EPR e-waste compliance?",
          a: "Our certificates and collection records go straight into your compliance file. If your EPR or audit team needs a set format, tell us when you request a quote.",
        },
        {
          q: "Do you handle data centre decommissioning?",
          a: "Yes. Servers, storage, switches and racks are disconnected and removed, drives are destroyed, and everything is documented for your records.",
        },
      ],
    },
    closing: {
      title: "Retiring IT at any of your Tamil Nadu sites?",
      body: "Share the city and a rough device list, and we’ll send back a plan and a price.",
      cta: "Get my quote",
    },
    whatsappText: "Hello SKV, I saw your ad. Our company has IT equipment to dispose of in Tamil Nadu. Please share a quote.",
  },
  {
    region: "tamilnadu",
    slug: "hard-disk-degaussing",
    service: "Hard Disk Degaussing",
    metaTitle: "Hard Disk Degaussing in Tamil Nadu | Certified Data Destruction | SKV",
    metaDescription:
      "Hard disk degaussing for companies in Chennai, Coimbatore, Madurai, Trichy and across Tamil Nadu: drives collected, serials checked, data destroyed and every batch recorded.",
    hero: {
      title: "Data Gone for Good.",
      accent: "Across Tamil Nadu.",
      intro: "We pick up retired drives, wipe them in a degausser and record every batch.",
      image: tnDegaussBanner,
      photo: "full",
      imageAlt: "A hard disk degaussing machine with a drive inside and a Data Erased screen, beside a stack of hard drives, a laptop showing a lock shield and a certificate of data destruction",
      pillars: [
        { icon: "magnet", title: "Degaussed", sub: "Unrecoverable" },
        { icon: "document", title: "Batch Record", sub: "For Audits" },
        { icon: "truck", title: "Statewide", sub: "Collection" },
      ],
      cta: "Get a Quote →",
      ctaShort: "Get a Quote →",
      headerCta: "Get a Quote",
      call: "Call Our Team",
      callShort: "Call Us",
    },
    form: {
      title: "Ask for a degaussing quote",
      intro: "Share a name and phone number, and we’ll call back for the city, drive count and drive types.",
      submit: "Get my quote",
      note: "Quoting costs nothing, and nothing is collected until you say yes.",
    },
    items: {
      title: "Storage media we degauss for Tamil Nadu companies",
      intro: "Drives can be loose, still inside machines, working or dead. Flash storage isn’t magnetic, so SSDs are erased or shredded instead.",
      cta: "Price my drives",
      list: [
        { icon: "laptop", label: "Laptop & PC hard disks" },
        { icon: "server", label: "Server & NAS disks" },
        { icon: "chip", label: "Portable backup drives" },
        { icon: "layers", label: "Data backup tapes" },
        { icon: "printer", label: "Copier hard disks" },
        { icon: "tools", label: "Crashed or dead disks" },
      ],
    },
    audiences: {
      title: "Who books degaussing with us",
      intro: "Organisations that must prove old records can never be read again.",
      list: [
        {
          icon: "bank",
          title: "Banks & insurers",
          body: "Drives from branch PCs and regional servers, each one matched to its serial and destroyed on record.",
        },
        {
          icon: "office",
          title: "IT firms & BPOs",
          body: "Disks pulled during refresh cycles and server swaps, cleared together in one collection.",
        },
        {
          icon: "government",
          title: "Hospitals & public offices",
          body: "Patient and citizen records on retired drives, destroyed with paperwork for your file.",
        },
      ],
    },
    cities: {
      title: "Hard disk degaussing for these Tamil Nadu cities",
      intro: "Our Chennai team plans drive pickups for offices in every part of the state.",
      list: [
        { name: "Chennai", note: "Branches in Arumbakkam, Ambattur and Taramani’s TIDEL Park" },
        { name: "Coimbatore", note: "Tech offices and manufacturing firms" },
        { name: "Madurai", note: "Regional offices and IT parks" },
        { name: "Trichy", note: "Banks, hospitals and industry" },
        { name: "Hosur", note: "Electronics and auto makers" },
        { name: "Salem", note: "Corporate and branch offices" },
        { name: "Tirunelveli", note: "Branch networks and IT park" },
        { name: "Vellore", note: "Hospitals and education campuses" },
        { name: "Erode", note: "Mills, exporters and offices" },
      ],
      cta: "Book for my city",
    },
    steps: {
      title: "How a degaussing job runs",
      intro: "Every drive is counted before it leaves your premises.",
      cta: "Start my booking",
      list: [
        {
          title: "Tell us what you have",
          body: "Roughly how many drives, which kinds and in which city. Use the form, give us a call or send a WhatsApp.",
        },
        {
          title: "Counted and collected",
          body: "Serial numbers are tallied against your list, and the drives travel in sealed, tracked transport.",
        },
        {
          title: "Degaussed and written up",
          body: "Each disk passes through the degausser, the batch is documented, and the empty casings go for recycling.",
        },
      ],
    },
    reasons: {
      title: "Why Tamil Nadu offices choose SKV for degaussing",
      intro: "Certified, documented destruction from a recycler licensed in the state.",
      image: hddDark,
      imageAlt: "Opened hard disk showing its platter and read arm",
      list: [
        { icon: "magnet", title: "Field beats the disk", body: "A strong magnetic pulse scrambles the recorded patterns for good." },
        { icon: "tools", title: "Dead drives covered", body: "No power or spin-up is needed, so failed disks go in too." },
        { icon: "search", title: "Serials reconciled", body: "We check each serial against your asset list before anything moves." },
        { icon: "document", title: "Proof for auditors", body: "Every batch gets a written destruction record for your files." },
        { icon: "shred", title: "SSDs not left out", body: "Flash drives get certified erasure or are shredded." },
        { icon: "certified", title: "Licensed and certified", body: "TNPCB-authorised, with R2v3 and ISO certifications." },
      ],
    },
    faq: {
      title: "Degaussing questions from Tamil Nadu companies",
      list: [
        {
          q: "Do you degauss drives outside Chennai?",
          a: "Yes. Drives are picked up from offices in Madurai, Coimbatore, Hosur, Trichy, Salem and elsewhere in the state. Include your city in the quote request.",
        },
        {
          q: "Is degaussed data recoverable?",
          a: "No. The magnetic field erases the patterns your files were stored in, so recovery software finds nothing to rebuild.",
        },
        {
          q: "Can a degaussed drive be reused?",
          a: "Generally no, because the factory servo tracks are erased too. If you want drives back in use, ask for certified software erasure.",
        },
        {
          q: "Do the drives need to be working?",
          a: "No. A disk that won’t start can be degaussed just the same, so dead and damaged drives join the batch.",
        },
        {
          q: "What about SSDs and pen drives?",
          a: "Their data sits on chips that magnets can’t affect, so we use certified erasure or a shredder for those.",
        },
        {
          q: "What record do we get for compliance?",
          a: "Each batch is documented to show its drives were destroyed. If your auditors want a particular format, tell us when you book.",
        },
        {
          q: "Can one booking cover branches in several cities?",
          a: "Yes. List every location and drive count, and the collections are planned as one job with one contact.",
        },
        {
          q: "What happens to the drives after degaussing?",
          a: "They’re dismantled, and the metals and parts go to recycling through our authorised process.",
        },
      ],
    },
    closing: {
      title: "Old drives sitting in a store room?",
      body: "Tell us the count and the city, and we’ll arrange documented degaussing.",
      cta: "Get my quote",
    },
    whatsappText: "Hello SKV, I saw your ad. We have hard drives to degauss in Tamil Nadu. Please share a quote.",
  },
  {
    region: "tamilnadu",
    slug: "office-demolition",
    service: "Office Demolition",
    metaTitle: "Office Demolition & Clearance in Tamil Nadu | Interiors + IT | SKV",
    metaDescription:
      "Office demolition and clearance across Tamil Nadu: workstations, partitions, false ceilings, raised floors, cabling and IT removed by one crew, with drive data destroyed first.",
    hero: {
      title: "From Office Interiors to IT Assets,",
      accent: "We Clear It All.",
      intro: "One crew removes interiors, furniture, cabling and IT, and destroys every drive’s data first.",
      image: tnDemolitionBanner,
      photo: "full",
      imageAlt: "A crew in hard hats taking down partitions and false-ceiling panels in an office, with old computers, network switches, cables and metal framing stacked on the floor",
      pillars: [
        { icon: "tools", title: "One Crew", sub: "Floor to Ceiling" },
        { icon: "lock", title: "Data Destroyed", sub: "Before Removal" },
        { icon: "calendar", title: "Handover", sub: "On Schedule" },
      ],
      cta: "Get a Quote →",
      ctaShort: "Get a Quote →",
      headerCta: "Get a Quote",
      call: "Call Our Team",
      callShort: "Call Us",
    },
    form: {
      title: "Ask for a clearance quote",
      intro: "Leave your name and number. We’ll call about the city, the floor area and when you hand over.",
      submit: "Get my quote",
      note: "Scoping is free, and work starts only after you agree the plan.",
    },
    items: {
      title: "Office demolition that takes out everything",
      intro: "One floor or a whole building, removed in one planned job.",
      cta: "Quote my office",
      list: [
        { icon: "desktop", label: "Desks & workstations" },
        { icon: "office", label: "Cabins & glass walls" },
        { icon: "layers", label: "False ceilings" },
        { icon: "tools", label: "Raised flooring" },
        { icon: "plug", label: "Network & power cables" },
        { icon: "rack", label: "Racks & cabinets" },
        { icon: "battery", label: "UPS units & batteries" },
        { icon: "router", label: "Network equipment" },
        { icon: "printer", label: "Copiers & printers" },
        { icon: "tv", label: "Screens & displays" },
        { icon: "laptop", label: "Computers & laptops" },
        { icon: "chip", label: "Hard disks & media" },
      ],
    },
    audiences: {
      title: "Offices we strip out statewide",
      intro: "Anything from one small branch to multi-floor tech park tenancies.",
      list: [
        {
          icon: "office",
          title: "Relocating companies",
          body: "Premises returned to the landlord as a bare shell after a move or consolidation.",
        },
        {
          icon: "bank",
          title: "Branches shutting down",
          body: "Counters, cabins and branch IT cleared out, with customer data destroyed before anything leaves.",
        },
        {
          icon: "factory",
          title: "Plant & admin blocks",
          body: "Office floors inside factories emptied of furniture, wiring and computers.",
        },
      ],
    },
    cities: {
      title: "Office demolition in these Tamil Nadu cities",
      intro: "Clearance crews are planned from Chennai and sent to sites across the state.",
      list: [
        { name: "Chennai", note: "Home base: TIDEL Park in Taramani, plus Ambattur and Arumbakkam" },
        { name: "Coimbatore", note: "Tech parks and commercial towers" },
        { name: "Madurai", note: "Branch and regional offices" },
        { name: "Trichy", note: "Offices and industrial premises" },
        { name: "Hosur", note: "Factory admin blocks" },
        { name: "Salem", note: "Commercial and branch offices" },
        { name: "Tirunelveli", note: "Offices and IT park units" },
        { name: "Vellore", note: "Campus and corporate offices" },
        { name: "Erode", note: "Mill offices and showrooms" },
      ],
      cta: "Plan my city’s clearance",
    },
    steps: {
      title: "From quote to an empty floor",
      intro: "Planned backwards from the day you hand the keys back.",
      cta: "Plan my clearance",
      list: [
        {
          title: "Share the site",
          body: "Send the city, the address, a rough floor size and a list of what should be removed, by form, phone or WhatsApp.",
        },
        {
          title: "Agree scope and phases",
          body: "We confirm what is removed, how each drive is handled and a schedule that matches your move.",
        },
        {
          title: "Dismantle and recycle",
          body: "The crew takes down the fit-out, hauls away the debris and sends the electronics to recycling or buyback.",
        },
      ],
    },
    reasons: {
      title: "Why offices across Tamil Nadu hire SKV",
      intro: "A single contractor for the interiors and the technology, with data handled properly.",
      image: officeClearance,
      imageAlt: "Cluttered office with old desks, swivel chairs, copiers and monitors left behind",
      list: [
        { icon: "tools", title: "Fit-out and IT together", body: "Partitions, ceilings and floors leave with the computers and servers." },
        { icon: "lock", title: "Drives handled first", body: "Each disk we find is erased or destroyed before any computer leaves." },
        { icon: "calendar", title: "Phased clearing", body: "Teams keep working while finished areas are emptied one by one." },
        { icon: "recycle", title: "Responsible disposal", body: "Debris goes for green disposal; electronics go to authorised recycling." },
        { icon: "rupee", title: "Buyback for working IT", body: "Machines with resale value earn money back after a full wipe." },
        { icon: "certified", title: "Authorised in the state", body: "Holds TNPCB authorisation plus R2v3 and ISO certification." },
      ],
    },
    faq: {
      title: "Office demolition questions from across Tamil Nadu",
      list: [
        {
          q: "Do you take office clearance jobs outside Chennai?",
          a: "Yes. Crews travel to Hosur, Coimbatore, Salem, Madurai, Trichy and other cities in the state. Say which city it is when requesting a quote.",
        },
        {
          q: "Can staff keep working during the clearance?",
          a: "Yes. We work in phases, emptying each area after its team has moved.",
        },
        {
          q: "Do you take out false ceilings and raised floors?",
          a: "Yes. Ceiling grids, raised-floor panels, carpet tiles, trays and the cables under them all come out.",
        },
        {
          q: "What happens to the company’s computers?",
          a: "We erase or destroy their drives first. Machines still in good shape qualify for buyback; the others go to authorised recycling.",
        },
        {
          q: "Can you clear a server room as part of the job?",
          a: "Yes. We disconnect the racks, UPS units, switches and wiring and carry them out in that same job.",
        },
        {
          q: "Is one quote enough for sites in two or more cities?",
          a: "Yes. Share each site and handover date, and we plan them together with a single point of contact.",
        },
        {
          q: "Do you work inside tech parks and shared buildings?",
          a: "Yes, as well as standalone premises. One of our branches is itself inside TIDEL Park, Taramani.",
        },
        {
          q: "How early should we book?",
          a: "As soon as the handover date is confirmed, so the clearance can be scheduled backwards from it.",
        },
      ],
    },
    closing: {
      title: "Keys going back soon?",
      body: "Share the city and the space; we’ll build the clearance schedule around your handover.",
      cta: "Get my quote",
    },
    whatsappText: "Hello SKV, I saw your ad. Our office in Tamil Nadu has to be cleared out. Please share a quote.",
  },
];

export const getLandingPage = (region: string, slug: string) => landingPages.find((p) => p.region === region && p.slug === slug);

export const landingPagePath = (p: LandingPage) => `${adLandingBase}${p.region}/${p.slug}`;
