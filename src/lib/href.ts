/** Site addresses never carry "#…" (Devakar, 28 Dec 2026). These two keep it that way. */

/** The section id when an address points inside the page being shown ("#quote", "/#enquiry"), otherwise null. */
export const jumpTarget = (href: string) => /^\/?#(.+)$/.exec(href)?.[1] ?? null;

/** A page address on this site without its "#…" part. Addresses on other sites are left alone. */
export const cleanHref = (href: string) => (href.startsWith("/") ? href.replace(/#.*$/, "") || "/" : href);
