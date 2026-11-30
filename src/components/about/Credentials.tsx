import Image, { type StaticImageData } from "next/image";
import iso9001 from "@/assets/images/cert-iso9001.webp";
import iso14001 from "@/assets/images/cert-iso14001.webp";
import r2 from "@/assets/images/cert-r2.webp";
import tnpcb from "@/assets/images/cert-tnpcb.webp";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Heading, Lede, bg, container, sectionY } from "@/components/ui/Section";

/**
 * Marks and the authorisation published on skvewasterecycling.com. Certificate
 * numbers, issuing bodies and validity dates are not published: get them from
 * SKV before adding any (see lib/site.ts).
 */
const marks: { src: StaticImageData; alt: string; name: string; desc: string }[] = [
  { src: iso9001, alt: "ISO 9001:2015 Quality Management certified company", name: "ISO 9001", desc: "Quality management" },
  { src: iso14001, alt: "ISO 14001 Environmental Management System", name: "ISO 14001", desc: "Environmental management" },
  { src: r2, alt: "R2v3 Certified Responsible Recycling", name: "R2 Certified", desc: "Responsible recycling" },
  {
    src: tnpcb,
    alt: "Tamil Nadu Pollution Control Board (TNPCB)",
    name: "TNPCB",
    desc: "Authorised collector & bulk consumer of e-waste in Chennai",
  },
];

export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className={`${bg.forest} ${sectionY}`}>
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16 xl:gap-24">
          <div>
            <Eyebrow dark>Certifications &amp; authorisation</Eyebrow>
            <Heading id="credentials-heading" dark>
              Standards your compliance team can check.
            </Heading>
          </div>
          <Lede dark className="lg:mb-1">
            Certified to quality, environmental and responsible-recycling
            standards, and working to Tamil Nadu Pollution Control Board
            policies.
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
