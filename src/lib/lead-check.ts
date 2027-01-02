/**
 * Checks that keep false leads out, shared by the form (so a visitor can fix a
 * mistake) and /api/leads (so the form can't be bypassed). Only details that
 * cannot belong to a real customer are refused; anything merely unusual is
 * still saved, with a note for the sales team.
 */

/** Services whose ad pages drew mostly false leads (Dec 2026): their ad forms also ask what needs collecting. */
const detailServices = ["Corporate E-Waste Recycling", "Office Demolition"];
export const needsDetails = (service: string) => detailServices.includes(service);

/** The number as one plain form, or "" if it can't be real: Indian mobile, Indian landline with its 0, or +country code. */
export function cleanPhone(raw: string): string {
  const text = raw.trim();
  let digits = text.replace(/\D/g, "");
  if (/^(\+|00)/.test(text) && !/^(0091|91)/.test(digits)) {
    const abroad = digits.replace(/^00/, "");
    return abroad.length >= 8 && abroad.length <= 15 && !madeUp(abroad) ? `+${abroad}` : "";
  }
  digits = digits.replace(/^00/, "");
  const mobile = digits.replace(/^(91|0)(?=\d{10}$)/, "");
  if (/^[6-9]\d{9}$/.test(mobile)) return madeUp(mobile) ? "" : mobile;
  const landline = digits.replace(/^91(?=\d{10}$)/, "0");
  return /^0[1-8]\d{9}$/.test(landline) && !madeUp(landline.slice(1)) ? landline : "";
}

/** 9999999999, 9000000000, 9876543210 and the like. */
function madeUp(digits: string) {
  return /(\d)\1{6}/.test(digits) || "01234567890123456789".includes(digits) || "98765432109876543210".includes(digits);
}

export type LeadFields = { name: string; phone: string; location: string; message: string };
export type LeadProblem = { field: keyof LeadFields; message: string };

const letters = (text: string) => (text.match(/\p{L}/gu) ?? []).length;

/** The first detail the visitor has to correct, or null. */
export function leadProblem(lead: LeadFields, onAdPage: boolean): LeadProblem | null {
  if (letters(lead.name) < 2 || /\d{3}/.test(lead.name)) return { field: "name", message: "Please enter your name" };
  // On ad pages the area is compulsory: a place name or a 6-digit PIN code.
  if (onAdPage && letters(lead.location) < 2 && !/\b[1-9]\d{2}\s?\d{3}\b/.test(lead.location)) {
    return { field: "location", message: "Please enter your area or PIN code" };
  }
  if (!cleanPhone(lead.phone)) return { field: "phone", message: "Please enter a valid 10-digit mobile number" };
  return null;
}

/** What needs collecting, in words: "10 laptops", not "22" or "...". */
export const detailsGiven = (text: string) => letters(text) >= 3;
