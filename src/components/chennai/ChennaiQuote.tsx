import { LeadForm } from "@/components/ui/LeadForm";
import {  } from "@/components/ui/Icons";
import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import type { PillarContent } from "@/lib/pillar";
import { getSettings, whatsappLink } from "@/lib/settings";
import { mainServices } from "@/lib/site";

/** The homepage's display face, as in every section below its hero. */
const hero = "font-display";

/** Closing form section: the page's title and contact details beside the site's lead form. */
export async function ChennaiQuote({ content }: { content: PillarContent }) {
  const site = await getSettings();
  const q = content.quote;
  return (
    <section id="quote" aria-labelledby="quote-heading" className="scroll-mt-24 bg-[#1f4d2c] text-white">
      <div className="mx-auto grid w-full max-w-[95rem] gap-10 px-5 py-16 sm:px-8 sm:py-20 md:px-10 lg:w-[92%] lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-0 lg:py-24 2xl:w-[90%]">
        <div>
          <h2 id="quote-heading" className={`${hero} text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em]`}>
            {q.title}
          </h2>
          <p className="mt-4 max-w-[30rem] text-[1.02rem] leading-[1.65] text-white/80">
            {q.body}
          </p>
          {/* Phones: phone, email and WhatsApp centred under the centred heading. */}
          <p className="mt-6 max-md:text-center">
            <a href={site.phoneHref} className={`${hero} text-[1.15rem] font-bold underline underline-offset-4 hover:text-[#b9e3a7]`}>
              {site.phoneDisplay}
            </a>
          </p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] max-md:justify-center">
            <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-[#b9e3a7]">
              {site.email}
            </a>
            <a href={whatsappLink(site)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-[#b9e3a7]">
              <WhatsAppBrandLogo className="size-4" /> WhatsApp
            </a>
          </p>
        </div>
        <div className="rounded-[1rem] bg-white p-6 text-[#141414] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-8">
          {/* Preselects this page's main service in the form's dropdown. */}
          <LeadForm defaultService={mainServices.find((m) => m.path === content.path)?.name} />
        </div>
      </div>
    </section>
  );
}
