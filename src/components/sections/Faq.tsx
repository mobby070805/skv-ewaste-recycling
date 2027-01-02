import { MoreFaqs } from "@/components/sections/MoreFaqs";
import { JumpLink } from "@/components/ui/JumpLink";
import { Arrow, Eyebrow, Heading, Lede, bg, container, outlineBtn, sectionY } from "@/components/ui/Section";
import { getHomeFaqs } from "@/lib/faq";
import { getSection } from "@/lib/page-content";
import { getSettings } from "@/lib/settings";

const Question = ({ q, a, open }: { q: string; a: string; open: boolean }) => (
  <details name="faq" open={open} className="group rounded-[1rem] border border-[#e2dfd6] bg-white">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-3.5 font-display text-[1rem] leading-snug font-bold text-[#141414] hover:text-[#0a6a22] lg:text-[1.05rem] [&::-webkit-details-marker]:hidden">
      {q}
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e5f3d7] text-[#0a5c1f] transition-[background-color,color,transform] duration-300 group-open:rotate-45 group-open:bg-[#0a5c1f] group-open:text-white"
      >
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M8 3v10M3 8h10" />
        </svg>
      </span>
    </summary>
    <p className="px-5 pb-5 text-[0.97rem] leading-[1.65] text-[#474747]">{a}</p>
  </details>
);

/** Questions as cards in two equal columns; phones show the first half, with an arrow for the rest. */
export async function Faq() {
  const [site, sec, faqs] = await Promise.all([getSettings(), getSection("home", "home.faq"), getHomeFaqs()]);
  // The intro may mention {phone}: it is shown as a call link.
  const [beforePhone, afterPhone] = sec.intro.split("{phone}");
  const half = Math.ceil(faqs.length / 2);
  return (
    <section id="faq" aria-labelledby="faq-heading" className={`${bg.sand} ${sectionY}`}>
      <div className={container}>
        <div className="mx-auto max-w-[46rem] text-center">
          <Eyebrow className="justify-center">{sec.eyebrow}</Eyebrow>
          <Heading id="faq-heading">{sec.heading}</Heading>
          <Lede className="mx-auto">
            {beforePhone}
            {afterPhone !== undefined && (
              <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-[#0a5c1f] underline underline-offset-4">
                {site.phoneDisplay}
              </a>
            )}
            {afterPhone}
          </Lede>
        </div>
        <div className="mt-8 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5">
          <div className="space-y-3">
            {faqs.slice(0, half).map((f, i) => (
              <Question key={f.q} {...f} open={i === 0} />
            ))}
          </div>
          <MoreFaqs>
            {faqs.slice(half).map((f) => (
              <Question key={f.q} {...f} open={false} />
            ))}
          </MoreFaqs>
        </div>
        <div className="mt-7 flex justify-center">
          <JumpLink href="#enquiry" className={outlineBtn}>
            Ask Our Team <Arrow />
          </JumpLink>
        </div>
      </div>
    </section>
  );
}
