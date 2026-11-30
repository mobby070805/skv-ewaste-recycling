import { founder, site } from "@/lib/site";

/**
 * Homepage FAQs. Every page's FAQ follows the same pattern: four questions
 * about SKV, then four questions people search for. Here, on the homepage,
 * both halves are about the company and e-waste in general; each service page
 * asks about its own service. No question is repeated on another page.
 * Answers only use facts SKV has published.
 * Also rendered as FAQPage structured data in app/page.tsx.
 */
export const faqs = [
  // About SKV
  {
    q: "Who is SKV E-Waste Recycling?",
    a: `${site.legalName} is a Chennai company that recycles electronics and retires IT equipment for businesses, run from its head office in Ambattur. ${founder.name} is the company’s ${founder.role} and has headed the business since ${founder.since}.`,
  },
  {
    q: "Is SKV a government-authorised recycler?",
    a: "Yes. SKV is approved by TNPCB as a collector and bulk handler of e-waste in Chennai, and its processes are certified to ISO 9001:2015 for quality, ISO 14001 for the environment and R2 for responsible recycling.",
  },
  {
    q: "Why do customers choose SKV?",
    a: "One accountable partner from pickup to recycling, secure handling of any stored data, and paperwork for every job. That approach has earned SKV more than 15,000 customers and over 10,000 completed projects.",
  },
  {
    q: "Where are SKV’s offices?",
    a: "Chennai has three: the head office in Ambattur, plus Arumbakkam and TIDEL Park in Taramani. Mumbai has one, in Andheri West. We collect from businesses in and around both cities; for anywhere else, ask our team.",
  },
  // What people search for
  {
    q: "What is e-waste?",
    a: "Any electrical or electronic equipment that has reached the end of its use: computers, phones, TVs, appliances, batteries, cables and the circuit boards inside them.",
  },
  {
    q: "Why should e-waste go to an authorised recycler?",
    a: "Electronics contain hazardous materials and, often, stored data. An authorised recycler handles both safely, recovers what can be reused, and gives you a record that the job was done properly.",
  },
  {
    q: "What is IT asset disposal (ITAD)?",
    a: "The secure retirement of an organisation’s computers, servers and other IT: the data is destroyed, value is recovered from equipment that still works, and the rest is recycled.",
  },
  {
    q: "How do I request a pickup or a quote?",
    a: `Use the enquiry form on this page, call or WhatsApp us on ${site.phoneDisplay}, or email ${site.email}. Sharing the equipment types, approximate quantities and location helps us respond with an accurate plan.`,
  },
] as const;
