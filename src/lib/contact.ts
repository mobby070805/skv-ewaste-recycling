/**
 * The contact details that interactive (client) components need, passed down
 * from getSettings() by their server wrappers. Kept free of server-only code
 * so it can be imported anywhere.
 */
export type Contact = {
  name: string;
  legalName: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  topBar: string;
};

/** WhatsApp chat link for the company number, with an optional opening message. */
export const whatsappLink = (c: { whatsappNumber: string }, text?: string) =>
  `https://wa.me/${c.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** The client-safe subset of the site settings. */
export const toContact = (s: Contact): Contact => ({
  name: s.name,
  legalName: s.legalName,
  email: s.email,
  phoneDisplay: s.phoneDisplay,
  phoneHref: s.phoneHref,
  whatsappNumber: s.whatsappNumber,
  topBar: s.topBar,
});
