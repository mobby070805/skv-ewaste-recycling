import Image, { type StaticImageData } from "next/image";
import iso9001 from "@/assets/images/cert-iso9001.webp";
import iso14001 from "@/assets/images/cert-iso14001.webp";
import r2 from "@/assets/images/cert-r2.webp";
import tnpcb from "@/assets/images/cert-tnpcb.webp";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Heading, Lede, bg, container, sectionY } from "@/components/ui/Section";
import { getSection } from "@/lib/page-content";

/**
 * Marks and the authorisation published on skvewasterecycling.com. Certificate
 * numbers, issuing bodies and validity dates are not published: get them from
 * SKV before adding any (see lib/site.ts).
 */
const logos: { src: StaticImageData; alt: string }[] = [
  { src: iso9001, alt: "ISO 9001:2015 Quality Management certified company" },
  { src: iso14001, alt: "ISO 14001 Environmental Management System" },
  { src: r2, alt: "R2v3 Certified Responsible Recycling" },
  {
    src: tnpcb,
    alt: "Tamil Nadu Pollution Control Board (TNPCB)",
  },
];

export async function Credentials() {
  const sec = await getSection("about", "about.credentials");
  // Logos stay in code, in this order; names and notes come from the CMS.
  const marks = logos.map((l, i) => ({ ...l, name: sec.items[i]?.title ?? "", desc: sec.items[i]?.body ?? "" }));
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className={`${bg.forest} ${sectionY}`}>
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16 xl:gap-24">
          <div>
            <Eyebrow dark>{sec.eyebrow}</Eyebrow>
            <Heading id="credentials-heading" dark>
              {sec.heading}
            </Heading>
          </div>
          <Lede dark className="lg:mb-1">
            {sec.intro}
          </Lede>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {marks.map((m, i) => (
            <Reveal
              as="li"
              key={m.name}
              delay={i * 80}
              className="flex flex-col rounded-[1rem] bg-[#faf8f3] p-5 text-[#141414] sm:p-6 xl:p-7"
            >
              <div className="grid h-24 place-items-center rounded-[0.75rem] bg-white sm:h-28">
                <Image src={m.src} alt={m.alt} sizes="160px" className="h-[4.25rem] w-auto object-contain sm:h-20" />
              </div>
              <p className="mt-5 font-display text-[1.1rem] leading-tight font-bold text-[#141414] sm:text-[1.2rem]">
                {m.name}
              </p>
              <p className="mt-1.5 text-[0.88rem] leading-snug text-[#474747] sm:text-[0.94rem]">{m.desc}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
