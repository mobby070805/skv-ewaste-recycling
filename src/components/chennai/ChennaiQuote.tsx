import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import { MailIcon, PhoneIcon } from "@/components/ui/Icons";
import { LeadForm } from "@/components/ui/LeadForm";
import { RackBackdrop } from "@/components/ui/RackBackdrop";
import { container } from "@/components/ui/Section";
import type { PillarContent } from "@/lib/pillar";
import { getSettings, whatsappLink } from "@/lib/settings";
import { mainServices } from "@/lib/site";

/** Closing form section, as on the homepage: the page's title and the contact details beside the lead form. */
export async function ChennaiQuote({ content }: { content: PillarContent }) {
  const site = await getSettings();
  const q = content.quote;
  const contacts = [
    { label: "Call", value: site.phoneDisplay, href: site.phoneHref, Icon: PhoneIcon, external: false },
    { label: "WhatsApp", value: site.phoneDisplay, href: whatsappLink(site, content.whatsappText), Icon: WhatsAppBrandLogo, external: true },
    { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: MailIcon, external: false },
  ];
  return (
    <section id="quote" aria-labelledby="quote-heading" className="relative isolate scroll-mt-24 overflow-hidden bg-[#01341c] text-white">
      <RackBackdrop />
      <div className={`${container} grid gap-9 py-14 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-16`}>
        <div>
          <h2 id="quote-heading" className="font-display text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance">
            {q.title}
          </h2>
          <p className="mt-4 max-w-[30rem] text-[1.02rem] leading-[1.65] text-white/80">{q.body}</p>
          <ul className="mt-8 border-t border-white/15">
            {contacts.map(({ label, value, href, Icon, external }) => (
              <li key={label} className="border-b border-white/15">
                <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-[#8fd36f] transition-colors group-hover:bg-white group-hover:text-[#01341c]">
                    <Icon className="size-[1.1rem]" />
                  </span>
                  <span>
                    <span className="block font-display text-[0.7rem] font-bold tracking-[0.08em] text-white/60 uppercase">{label}</span>
                    <span className="block font-display text-[0.98rem] font-bold">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.1rem] bg-[#faf8f3] p-6 text-[#141414] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-8">
          {/* Preselects this page's main service in the form's dropdown. */}
          <LeadForm defaultService={mainServices.find((m) => m.path === content.path)?.name} />
        </div>
      </div>
    </section>
  );
}
