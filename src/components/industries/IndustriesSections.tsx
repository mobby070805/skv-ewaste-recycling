import Image from "next/image";
import Link from "next/link";
import { heroAlt, heroPhotos } from "@/components/chennai/ChennaiSections";
import floor from "@/assets/images/itam-workstations.webp";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { PhoneIcon } from "@/components/ui/Icons";
import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import { LeadForm } from "@/components/ui/LeadForm";
import { RackBackdrop } from "@/components/ui/RackBackdrop";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow, Eyebrow, bg, container, primaryBtn, sectionY } from "@/components/ui/Section";
import { cmsImagesUnoptimized, mediaUrl } from "@/lib/cms";
import { getSection } from "@/lib/page-content";
import { getIndustryPage } from "@/lib/service-pages";
import { getSettings, whatsappLink } from "@/lib/settings";

/**
 * The /industries hub: one card per industry page, then a pointer to the
 * corporate e-waste page and the enquiry form. The words are the CMS page
 * "industries" (cms/data/pages/industries.json); each card's picture is the
 * hero picture of the industry page it links to. A card whose page isn't
 * published is left out, so a card can be added in the CMS ahead of its page.
 */

const ctaCls =
  "group/cta inline-flex h-11 items-center gap-2 rounded-lg bg-[#0a5c1f] px-5 font-display text-[0.8rem] font-bold tracking-[0.03em] text-white uppercase shadow-[0_10px_22px_-14px_rgba(1,52,28,0.9)] transition-colors hover:bg-[#01341c]";

export async function IndustriesHero() {
  const sec = await getSection("industries", "industries.hero");
  return (
    <section aria-labelledby="industries-page-heading" className="bg-[#f5f6f0] py-8 sm:py-10 lg:pb-14">
      <div className={container}>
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
              Industries
            </li>
          </ol>
        </nav>
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            {sec.eyebrow && <Eyebrow>{sec.eyebrow}</Eyebrow>}
            <h1
              id="industries-page-heading"
              className="mt-3 font-display text-[clamp(2.2rem,1.3rem+3vw,4rem)] leading-[1.05] font-[760] tracking-[-0.02em] text-balance text-[#141414] max-sm:text-[2rem] max-sm:leading-[1.12]"
            >
              {sec.heading} <span className="text-[#0a6a22]">{sec.highlight}</span>
            </h1>
          </div>
          <p className="max-w-[34rem] text-[clamp(1.02rem,0.95rem+0.3vw,1.14rem)] leading-[1.7] text-[#2b2b2b] lg:mb-1">
            {sec.intro}
          </p>
        </div>
        <EnquiryLink className={`${primaryBtn} mt-7`}>
          Request a Pickup <Arrow />
        </EnquiryLink>
      </div>
    </section>
  );
}

/** The industry page an item links to, if it is published. */
async function linkedPage(link: string) {
  const m = /^\/industries\/([a-z0-9-]+)$/.exec(link.trim());
  return m ? getIndustryPage(m[1]) : null;
}

export async function IndustriesGrid() {
  const sec = await getSection("industries", "industries.grid");
  const cards = (
    await Promise.all(sec.items.map(async (item) => ({ item, page: await linkedPage(item.link) })))
  ).filter((c) => c.page !== null);
  return (
    <section aria-label="Industries we serve" className={`${bg.ivory} ${sectionY}`}>
      {/* Wrapping rows, centred, so a part-filled last row sits in the middle. */}
      <ul className={`${container} flex flex-wrap justify-center gap-5 lg:gap-6`}>
        {cards.map(({ item, page }, i) => {
          const v = page!.visual;
          return (
            <Reveal as="li" key={item.link} delay={(i % 3) * 80} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc((100%-3rem)/3)]">
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.1rem] border border-[#e6e3da] bg-white shadow-[0_2px_10px_-6px_rgba(1,52,28,0.12)] transition-shadow duration-300 hover:shadow-[0_28px_56px_-32px_rgba(1,52,28,0.45)]">
                <div className="relative aspect-[5/4] overflow-hidden">
                  <Image
                    src={v.image ? mediaUrl(v.image.url) : heroPhotos[v.photo]}
                    alt={heroAlt(v)}
                    fill
                    unoptimized={v.image ? cmsImagesUnoptimized : false}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-display text-[0.7rem] font-bold tracking-[0.08em] text-[#2f8a1b] uppercase">{item.label}</p>
                  <h2 className="mt-2 font-display text-[1.35rem] leading-tight font-extrabold tracking-[-0.015em] text-[#141414]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-[0.95rem] leading-[1.6] text-[#474747]">{item.body}</p>
                  <div className="mt-auto pt-6">
                    <Link href={item.link} className={ctaCls}>
                      {sec.button}
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-0.5">
                        →
                      </span>
                      <span className="sr-only">: {item.title}</span>
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

/** Pointer to the corporate e-waste page (P2), the parent of the industry pages. */
export async function IndustriesCorporate() {
  const sec = await getSection("industries", "industries.corporate");
  return (
    <section aria-labelledby="industries-corporate-heading" className={`bg-white ${sectionY}`}>
      <div className={container}>
      <div className="grid items-center gap-8 overflow-hidden rounded-[1.25rem] bg-[#f5f6f0] p-7 sm:p-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-14">
        <div>
          {sec.eyebrow && <Eyebrow>{sec.eyebrow}</Eyebrow>}
          <h2
            id="industries-corporate-heading"
            className="mt-3 font-display text-[clamp(1.6rem,1.2rem+1.5vw,2.4rem)] leading-[1.15] font-extrabold tracking-[-0.02em] text-balance text-[#141414]"
          >
            {sec.heading}
          </h2>
          <p className="mt-4 max-w-[44rem] text-[1rem] leading-[1.7] text-[#2b2b2b]">{sec.intro}</p>
        {sec.button && sec.buttonLink && (
          <Link href={sec.buttonLink} className={`${ctaCls} mt-7`}>
            {sec.button}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover/cta:translate-x-0.5">
              →
            </span>
          </Link>
        )}
        </div>
        <div className="relative overflow-hidden rounded-[1.25rem] aspect-[16/10]">
          <Image src={floor} alt="Rows of desks and monitors on an open office floor" fill sizes="(min-width: 1024px) 32vw, 90vw" className="object-cover" />
        </div>
      </div>
      </div>
    </section>
  );
}

/** "Your industry isn't listed" help beside the lead form. */
export async function IndustriesHelp() {
  const [site, sec] = await Promise.all([getSettings(), getSection("industries", "industries.help")]);
  return (
    <section aria-labelledby="industries-help-heading" className={`relative isolate overflow-hidden bg-[#01341c] text-white ${sectionY}`}>
      <RackBackdrop />
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <h2
            id="industries-help-heading"
            className="font-display text-[clamp(1.85rem,1.2rem+2.2vw,3rem)] leading-[1.13] font-extrabold tracking-[-0.02em] text-balance"
          >
            {sec.heading}
          </h2>
          <p className="mt-4 max-w-[32rem] text-[1.02rem] leading-[1.65] text-white/80">{sec.intro}</p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-display text-[0.98rem] font-bold max-md:justify-center">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-[#b9e3a7]">
              <PhoneIcon className="size-4" /> {site.phoneDisplay}
            </a>
            <a
              href={whatsappLink(site, "Hello SKV, I'd like to arrange e-waste disposal for my organisation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-[#b9e3a7]"
            >
              <WhatsAppBrandLogo className="size-4" /> WhatsApp
            </a>
          </p>
        </div>
        <div id="enquiry" className="scroll-mt-28 rounded-[1.1rem] bg-[#faf8f3] p-6 text-[#141414] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-8">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
