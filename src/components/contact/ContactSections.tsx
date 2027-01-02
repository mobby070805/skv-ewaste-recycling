import { RouteScene } from "@/components/art/scenes";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { LeadForm } from "@/components/ui/LeadForm";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import { OfficeMap } from "@/components/ui/OfficeMap";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Heading, Lede, bg, container, sectionY } from "@/components/ui/Section";
import { getSection, type Section } from "@/lib/page-content";
import { getSettings, whatsappLink, type Settings } from "@/lib/settings";

/**
 * Contact page sections. Copy is this page's own (see the unique-content
 * rule): written for someone ready to get in touch, not a repeat of the
 * homepage's enquiry section.
 */

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** Call, WhatsApp and email, with the details from the site settings (CMS). */
const methodsFor = (site: Settings, sec: Section): { label: string; value: string; note: string; href: string; external: boolean; Icon: Icon }[] => [
  {
    label: sec.items[0]?.title ?? "",
    value: site.phoneDisplay,
    note: sec.items[0]?.body ?? "",
    href: site.phoneHref,
    external: false,
    Icon: PhoneIcon,
  },
  {
    label: sec.items[1]?.title ?? "",
    value: site.phoneDisplay,
    note: sec.items[1]?.body ?? "",
    href: whatsappLink(site, "Hello SKV, I have a question about e-waste recycling."),
    external: true,
    Icon: WhatsAppBrandLogo,
  },
  {
    label: sec.items[2]?.title ?? "",
    value: site.email,
    note: sec.items[2]?.body ?? "",
    href: `mailto:${site.email}`,
    external: false,
    Icon: MailIcon,
  },
];

/** Heading and intro beside the booking form. */
export async function ContactHero() {
  const [sec, form] = await Promise.all([getSection("contact", "contact.hero"), getSection("contact", "contact.callback")]);
  return (
    <section aria-labelledby="contact-page-heading" className={`${bg.ivory} pb-14 sm:pb-16 lg:pb-20`}>
      <div className={`${container} pt-8 sm:pt-10 lg:pt-12`}>
        <nav aria-label="Breadcrumb" className="font-display text-[0.8rem] font-semibold text-[#5e5e5e]">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#2f8a1b]">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a3a3a3]">
              /
            </li>
            <li aria-current="page" className="text-[#141414]">
              Contact
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-20">
        <div>
          <h1
            id="contact-page-heading"
            className="font-display text-[clamp(2.2rem,1.3rem+3vw,4rem)] leading-[1.05] font-[760] tracking-[-0.02em] text-balance text-[#141414] max-sm:text-[2rem] max-sm:leading-[1.12]"
          >
            {sec.heading} <span className="text-[#0a6a22]">{sec.highlight}</span>
          </h1>
          <p className="mt-6 max-w-[38rem] text-[clamp(1.02rem,0.95rem+0.3vw,1.16rem)] leading-[1.7] text-[#2b2b2b]">
            {sec.intro}
          </p>
          <RouteScene className="mt-9 overflow-hidden rounded-[1.25rem] bg-[#eaf4e2] max-lg:hidden" label="An SKV truck on the road, with pins marking its Chennai and Mumbai offices" />
        </div>

        {/* The booking form beside the heading; on phones it follows the intro. */}
        <div id="enquiry" className="scroll-mt-28 rounded-[1rem] border border-[#ebe8e0] bg-white p-6 shadow-[0_24px_48px_-32px_rgba(1,52,28,0.35)] sm:p-8">
          <h2 id="contact-form-heading" className="font-display text-[1.5rem] font-extrabold tracking-[-0.015em] text-[#141414] lg:text-[1.7rem]">
            {form.heading}
          </h2>
          <p className="mt-2 mb-7 text-[0.96rem] leading-[1.6] text-[#474747]">
            {form.intro}
          </p>
          <LeadForm />
        </div>
        </div>
      </div>
    </section>
  );
}

/** Call, WhatsApp and email beside the office map. */
export async function ContactBook() {
  const [settings, hero, offices] = await Promise.all([
    getSettings(),
    getSection("contact", "contact.hero"),
    getSection("contact", "contact.offices"),
  ]);
  const methods = methodsFor(settings, hero);
  return (
    <section aria-labelledby="contact-offices-heading" className={`bg-white ${sectionY}`}>
      <div className={`${container} grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 xl:gap-20`}>
        {/* Call, WhatsApp and email: three columns on tablets, stacked rows beside the map on desktop. */}
        <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-1">
          {methods.map((m, i) => (
            <Reveal as="li" key={m.label} delay={i * 80}>
              <a
                href={m.href}
                {...(m.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full flex-col gap-5 rounded-[1rem] border border-[#ebe8e0] bg-white p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#3d9f25]/40 hover:shadow-[0_24px_48px_-28px_rgba(1,52,28,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 max-sm:flex-row max-sm:items-start max-sm:gap-4 sm:p-6 lg:flex-row lg:items-center lg:gap-5"
              >
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-[0.85rem] bg-[#e5f3d7] text-[#1d5e33] transition-colors duration-300 group-hover:bg-[#3d9f25] group-hover:text-white"
                >
                  <m.Icon className="size-6" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-display text-[0.72rem] font-bold tracking-[0.08em] text-[#5e5e5e] uppercase">{m.label}</span>
                  <span className="mt-1 font-display text-[1.15rem] font-bold break-words text-[#141414] group-hover:text-[#2f8a1b]">
                    {m.value}
                  </span>
                  <span className="mt-1.5 text-[0.92rem] leading-[1.55] text-[#474747]">{m.note}</span>
                </span>
                <span aria-hidden="true" className="ml-auto hidden text-[#2f8a1b] transition-transform duration-300 group-hover:translate-x-1 lg:block">
                  →
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
        <div>
          <Eyebrow>{offices.eyebrow}</Eyebrow>
          <Heading id="contact-offices-heading">{offices.heading}</Heading>
          <Lede>
            {offices.intro}
          </Lede>
          <div className="mt-8">
            <OfficeMap />
          </div>
        </div>
      </div>
    </section>
  );
}

const mapsHref = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/** Every office's full address in one place. */
export async function ContactOffices() {
  const [{ offices }, sec] = await Promise.all([getSettings(), getSection("contact", "contact.addresses")]);
  return (
    <section aria-labelledby="addresses-heading" className={`${bg.sand} ${sectionY}`}>
      <div className={container}>
        <h2 id="addresses-heading" className="font-display text-[clamp(1.5rem,1.1rem+1.3vw,2.1rem)] font-extrabold tracking-[-0.015em] text-[#141414]">
          {sec.heading}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {offices.map((o, i) => (
            <Reveal as="li" key={o.street} delay={(i % 4) * 70}>
              <article className="flex h-full flex-col rounded-[1rem] border border-[#ebe8e0] bg-white p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <PinIcon aria-hidden="true" className="size-7 shrink-0 text-[#0a5c1f]" strokeWidth={1.4} />
                  {i === 0 && (
                    <span className="rounded-full bg-[#e5f3d7] px-2.5 py-1 font-display text-[0.64rem] font-bold tracking-[0.08em] text-[#1d5e33] uppercase">
                      {sec.secondary}
                    </span>
                  )}
                </div>
                <p className="mt-4 font-display text-[0.72rem] font-bold tracking-[0.08em] text-[#5e5e5e] uppercase">{o.city}</p>
                <h3 className="mt-1 font-display text-[1.12rem] leading-snug font-bold text-[#141414]">{o.area}</h3>
                <address className="mt-2 text-[0.92rem] leading-[1.6] text-[#474747] not-italic">{o.lines.join(" ")}</address>
                <a
                  href={mapsHref(o.mapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 font-display text-[0.86rem] font-bold text-[#2f8a1b] hover:text-[#141414]"
                >
                  {sec.button} <span aria-hidden="true">→</span>
                  <span className="sr-only"> to the {o.area} office (opens Google Maps)</span>
                </a>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
