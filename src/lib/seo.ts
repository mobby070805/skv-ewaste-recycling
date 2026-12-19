/**
 * Search titles follow one pattern on every page: "<what the page is> | SKV E-Waste Recycling".
 * Keep the first part to 36 characters or fewer so the whole title stays within 60 characters,
 * and keep descriptions at 160 characters or fewer so Google shows them in full.
 * (The ending was "SKV E-Waste Recycling Pvt. Ltd." until 19 Dec 2026; it made most titles too long.)
 */
export const brand = "SKV E-Waste Recycling";

/** The full title for a page, e.g. "Contact Us | SKV E-Waste Recycling". */
export const fullTitle = (page: string) => `${page} | ${brand}`;

/** Removes an old "| SKV…" ending from a CMS title, so the brand is never repeated. */
export const stripBrand = (title: string) => title.replace(/\s*[|–-]\s*SKV\b.*$/i, "").trim();
