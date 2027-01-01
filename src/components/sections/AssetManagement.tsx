import { EraseScene } from "@/components/art/scenes";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { Arrow, Check, Eyebrow, Heading, Lede, container, primaryBtn, sectionY } from "@/components/ui/Section";
import { getSection } from "@/lib/page-content";
import { serviceSlug, type ServiceName } from "@/lib/site";

/** The four specialist services, in order: page anchor and enquiry-form option. Words come from the CMS. */
const specialist: ServiceName[] = ["Blancco Data Erasing", "Data Sanitisation", "Desktop & Laptop Buyback", "Infrastructure Disposal"];

/** Corporate IT retirement: the erasure scene beside the four promises, then the specialist services behind them. */
export async function AssetManagement() {
  const [sec, more] = await Promise.all([getSection("home", "home.asset-management"), getSection("home", "home.specialist-services")]);
  return (
    <section id="it-asset-management" aria-labelledby="itam-heading" className={"bg-[#0a3d22] text-white"}>
      <div className={`${container} ${sectionY}`}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <EraseScene className="mx-auto w-full max-w-[38rem] max-lg:order-2" label="A laptop's files are erased one by one and a certificate is stamped for the drive" />
          <div className="max-lg:order-1">
            <Eyebrow dark>{sec.eyebrow}</Eyebrow>
            <Heading id="itam-heading" dark>
              {sec.heading}
            </Heading>
            <Lede dark>{sec.intro}</Lede>
            <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {sec.items.map((s) => (
                <li key={s.title} className="flex gap-3">
                  <Check dark />
                  <div>
                    <h3 className="font-display text-[1.02rem] leading-snug font-bold">{s.title}</h3>
                    <p className="mt-1 text-[0.93rem] leading-[1.55] text-white/80">{s.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <EnquiryLink service="IT Asset Recovery" className={`${primaryBtn} mt-9 max-lg:hidden`}>
              {sec.button} <Arrow />
            </EnquiryLink>
          </div>
        </div>

      </div>

      {/* A band of its own, so each half fits on one screen. */}
      <div id="all-services" className="scroll-mt-20 bg-[#0f5230]">
        <div className={`${container} ${sectionY}`}>
          <div className="grid gap-x-16 gap-y-3 max-md:text-center lg:grid-cols-2 lg:items-end">
            <h3 className="font-display text-[clamp(1.4rem,1.1rem+1vw,2rem)] leading-[1.15] font-extrabold tracking-[-0.015em]">{more.heading}</h3>
            <p className="max-w-[36rem] text-[1rem] leading-[1.6] text-white/80 max-md:mx-auto">{more.intro}</p>
          </div>
          <ul className="swipe-row relative mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specialist.map((name, i) => {
              const title = more.items[i]?.title || name;
              return (
                <li
                  key={name}
                  id={`service-${serviceSlug(name)}`}
                  className="group relative flex scroll-mt-32 flex-col rounded-[1.1rem] bg-white/[0.07] p-5 ring-1 ring-white/12 transition-colors duration-300 hover:bg-white/[0.12] xl:p-6"
                >
                  <h4 className="font-display text-[1.12rem] leading-snug font-extrabold">{title}</h4>
                  <p className="mt-2 mb-4 text-[0.94rem] leading-[1.55] text-white/80">{more.items[i]?.body}</p>
                  <EnquiryLink
                    service={name}
                    ariaLabel={`Enquire about ${title}`}
                    className="mt-auto inline-flex min-h-11 items-center gap-2 self-start font-display text-[0.92rem] font-bold text-[#a6dd86] after:absolute after:inset-0 after:rounded-[1.1rem] group-hover:text-white"
                  >
                    Enquire <Arrow />
                  </EnquiryLink>
                </li>
              );
            })}
          </ul>
          {/* Phones and tablets: the button closes the section. */}
          <div className="mt-8 max-md:flex max-md:justify-center lg:hidden">
            <EnquiryLink service="IT Asset Recovery" className={primaryBtn}>
              {sec.button} <Arrow />
            </EnquiryLink>
          </div>
        </div>
      </div>
    </section>
  );
}
