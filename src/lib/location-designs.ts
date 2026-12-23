/**
 * Every page opens Hero, Why choose us, How it works (website rules);
 * the order after that, the hero side and the map change per page.
 *
 * Location pages (/chennai/e-waste-recycling-in-<area>) share one set of
 * parts, so each one gets its own order of sections, hero side and an area
 * map drawn for that place, and no two of them read like the same template.
 *
 * The map is a drawing, not to scale: it shows the roads, water and districts
 * a local reader knows, with the page's localities pinned around them. Pins
 * match the page's first "Page section" points, in order.
 */
export type LocationSection =
  | "figures"
  | "why"
  | "map"
  | "steps"
  | "offer"
  | "industries"
  | "certifications"
  | "branches"
  | "reviews";

type Pt = { x: number; y: number };

export type AreaScene = {
  /** Roads: an SVG path in a 600 x 440 box, a label and where the label sits. */
  roads: { d: string; label: string; at: Pt; angle?: number; major?: boolean }[];
  /** Water (river, sea, lake), drawn under the roads. */
  water?: { d: string; label: string; at: Pt }[];
  /** Built-up districts or industrial parks, as soft blocks. */
  blocks?: { x: number; y: number; w: number; h: number; label?: string }[];
  /** Railway line, drawn with sleepers. */
  rail?: { d: string; label: string; at: Pt };
  /** One pin per locality, in the order of the page section's points. */
  pins: Pt[];
  /** Where SKV's collections come from, at the map's edge. */
  from: { at: Pt; label: string; route: string };
};

export type LocationDesign = {
  order: LocationSection[];
  /** Hero photo on the left on large screens. */
  heroFlip?: boolean;
  /** Map section on a deep-green band. */
  mapDark?: boolean;
  /** Map on the right of the text (default left). */
  mapRight?: boolean;
  scene: AreaScene;
};

const rest: LocationSection[] = ["certifications", "branches", "reviews"];

const designs: Record<string, LocationDesign> = {
  "e-waste-recycling-in-tambaram": {
    order: ["figures", "why", "steps", "map", "offer", "industries", ...rest],
    mapRight: true,
    scene: {
      rail: { d: "M300 0 L300 440", label: "Suburban railway", at: { x: 310, y: 28 } },
      roads: [
        { d: "M40 0 C 140 120 220 200 290 260 S 420 380 480 440", label: "GST Road", at: { x: 128, y: 92 }, angle: 42, major: true },
        { d: "M300 230 C 380 220 470 180 600 170", label: "Velachery Road", at: { x: 470, y: 166 }, angle: -6 },
      ],
      blocks: [
        { x: 190, y: 250, w: 90, h: 60, label: "West" },
        { x: 320, y: 250, w: 90, h: 60, label: "East" },
        { x: 470, y: 330, w: 100, h: 70, label: "MEPZ" },
        { x: 30, y: 120, w: 115, h: 50, label: "Chromepet" },
        { x: 400, y: 200, w: 120, h: 50, label: "Selaiyur" },
      ],
      pins: [{ x: 300, y: 285 }, { x: 128, y: 160 }, { x: 500, y: 242 }, { x: 550, y: 388 }],
      from: { at: { x: 40, y: 30 }, label: "From SKV Chennai branches", route: "M40 30 C 60 80 100 120 128 160" },
    },
  },
  "e-waste-recycling-in-adyar": {
    order: ["why", "steps", "map", "offer", "certifications", "figures", "industries", "branches", "reviews"],
    heroFlip: true,
    scene: {
      water: [
        { d: "M0 110 C 120 80 220 140 330 120 S 480 70 520 90 L520 140 C 470 120 400 170 330 170 S 120 130 0 160 Z", label: "Adyar River", at: { x: 90, y: 150 } },
        { d: "M520 0 L600 0 L600 440 L540 440 C 560 300 530 160 520 0 Z", label: "Bay of Bengal", at: { x: 548, y: 250 } },
      ],
      roads: [
        { d: "M260 170 L250 440", label: "LB Road", at: { x: 262, y: 330 }, angle: 88, major: true },
        { d: "M250 300 C 340 300 430 320 520 330", label: "To Besant Nagar", at: { x: 360, y: 300 }, angle: 4 },
        { d: "M480 330 L470 440", label: "ECR", at: { x: 482, y: 420 }, angle: 86 },
      ],
      blocks: [
        { x: 150, y: 190, w: 90, h: 70, label: "Adyar" },
        { x: 60, y: 40, w: 110, h: 50, label: "Kotturpuram" },
        { x: 375, y: 345, w: 125, h: 70, label: "Besant Nagar" },
      ],
      pins: [{ x: 225, y: 252 }, { x: 482, y: 408 }, { x: 155, y: 84 }, { x: 330, y: 230 }],
      from: { at: { x: 360, y: 430 }, label: "From SKV TIDEL Park, Taramani", route: "M360 430 C 330 380 320 300 330 230" },
    },
  },
  "e-waste-recycling-in-perungudi": {
    order: ["figures", "why", "steps", "industries", "map", "offer", ...rest],
    mapDark: true,
    mapRight: true,
    scene: {
      roads: [
        { d: "M330 0 C 320 120 340 300 360 440", label: "OMR (Rajiv Gandhi Salai)", at: { x: 344, y: 200 }, angle: 86, major: true },
        { d: "M0 250 C 120 240 220 230 330 225", label: "Velachery side", at: { x: 60, y: 238 }, angle: -3 },
      ],
      water: [{ d: "M60 300 C 120 280 210 300 230 350 S 150 430 80 410 S 20 320 60 300 Z", label: "Pallikaranai marsh", at: { x: 100, y: 360 } }],
      blocks: [
        { x: 360, y: 60, w: 120, h: 90, label: "IT parks" },
        { x: 165, y: 110, w: 145, h: 70, label: "Industrial estate" },
        { x: 370, y: 260, w: 110, h: 80, label: "Thoraipakkam" },
      ],
      pins: [{ x: 465, y: 142 }, { x: 292, y: 172 }, { x: 465, y: 332 }, { x: 150, y: 222 }],
      from: { at: { x: 330, y: 10 }, label: "From SKV TIDEL Park, Taramani", route: "M330 10 C 350 50 420 90 465 142" },
    },
  },
  "e-waste-recycling-in-poonamallee": {
    order: ["why", "steps", "map", "offer", "figures", "industries", ...rest],
    heroFlip: true,
    mapDark: true,
    scene: {
      roads: [
        { d: "M0 200 C 160 210 330 190 600 170", label: "Bangalore Highway", at: { x: 40, y: 188 }, angle: -2, major: true },
        { d: "M330 190 C 400 260 470 330 600 380", label: "Mount-Poonamallee Road", at: { x: 352, y: 222 }, angle: 35 },
        { d: "M200 205 L180 0", label: "To Thirumazhisai", at: { x: 205, y: 170 }, angle: -84 },
      ],
      blocks: [
        { x: 270, y: 215, w: 120, h: 60, label: "Poonamallee" },
        { x: 30, y: 40, w: 135, h: 65, label: "Thirumazhisai" },
        { x: 440, y: 345, w: 130, h: 60, label: "Kattupakkam" },
        { x: 30, y: 225, w: 150, h: 60, label: "Nazarethpettai" },
      ],
      pins: [{ x: 372, y: 268 }, { x: 148, y: 98 }, { x: 552, y: 398 }, { x: 162, y: 278 }],
      from: { at: { x: 590, y: 120 }, label: "From SKV Ambattur (head office)", route: "M590 120 C 520 160 440 210 372 268" },
    },
  },
  "e-waste-recycling-in-sriperumbudur": {
    order: ["why", "steps", "industries", "map", "certifications", "offer", "figures", "branches", "reviews"],
    scene: {
      roads: [
        { d: "M0 140 C 200 150 400 130 600 120", label: "Bangalore Highway", at: { x: 420, y: 118 }, angle: -2, major: true },
        { d: "M300 140 C 330 250 380 340 420 440", label: "Towards Oragadam", at: { x: 330, y: 250 }, angle: 62 },
        { d: "M450 130 L520 440", label: "To Irungattukottai", at: { x: 500, y: 330 }, angle: 77 },
      ],
      blocks: [
        { x: 90, y: 165, w: 150, h: 100, label: "SIPCOT" },
        { x: 230, y: 345, w: 125, h: 70, label: "Oragadam" },
        { x: 440, y: 195, w: 150, h: 80, label: "Irungattukottai" },
        { x: 200, y: 25, w: 175, h: 60, label: "Sriperumbudur town" },
      ],
      pins: [{ x: 222, y: 258 }, { x: 337, y: 408 }, { x: 570, y: 268 }, { x: 357, y: 78 }],
      from: { at: { x: 590, y: 60 }, label: "From SKV Chennai branches", route: "M590 60 C 520 50 430 50 357 78" },
    },
  },
};

export const locationDesign = (slug: string): LocationDesign | undefined => designs[slug];
