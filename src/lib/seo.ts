/**
 * Search titles follow one pattern on every page: "<what the page is> | SKV E-Waste Recycling Pvt. Ltd."
 * Keep the first part short (about 35 characters) so the whole title stays near 60–70 characters,
 * and keep descriptions at 160 characters or fewer so Google shows them in full.
 */
export const brand = "SKV E-Waste Recycling Pvt. Ltd.";

/** The full title for a page, e.g. "Contact Us | SKV E-Waste Recycling Pvt. Ltd.". */
export const fullTitle = (page: string) => `${page} | ${brand}`;

/** Removes an old "| SKV…" ending from a CMS title, so the brand is never repeated. */
export const stripBrand = (title: string) => title.replace(/\s*[|–-]\s*SKV\b.*$/i, "").trim();
