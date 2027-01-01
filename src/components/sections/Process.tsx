import Image from "next/image";
import collection from "@/assets/images/process-step-1.webp";
import dismantling from "@/assets/images/process-step-2.webp";
import segregation from "@/assets/images/process-step-3.webp";
import recovery from "@/assets/images/process-step-4.webp";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Heading, Lede, container, sectionY } from "@/components/ui/Section";
import { getSection, withBreaks } from "@/lib/page-content";

/** Photo for each step, in order; the step words come from the CMS. */
const photos = [
  { src: collection, alt: "SKV E-Waste Recycling truck beside wrapped pallets of old computers" },
  { src: dismantling, alt: "Gloved hands dismantling a circuit board beside an open hard drive" },
  { src: segregation, alt: "Labelled bins of circuit boards, plastics, metals and storage devices" },
  { src: recovery, alt: "Coils of recovered copper wire" },
];

/** How it works: four steps, each with its photo; on phones they are a swipe row. */
export async function Process() {
  const sec = await getSection("home", "home.process");
  return (
    <section id="process" aria-labelledby="process-heading" className={`relative overflow-hidden bg-[#01341c] text-white ${sectionY}`}>
      <div className={container}>
        <div className="grid gap-x-16 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow dark>{sec.eyebrow}</Eyebrow>
            <Heading id="process-heading" dark>
              {withBreaks(sec.heading)}
            </Heading>
          </div>
          <div className="max-md:text-center">
            <Lede dark className="max-md:mx-auto">
              {sec.intro} {sec.body}
            </Lede>
          </div>
        </div>

        <ol className="swipe-row mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
          {photos.map((p, i) => (
            <Reveal as="li" key={i} delay={i * 90}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem]">
                <Image src={p.src} alt={p.alt} fill placeholder="blur" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 80vw" className="object-cover" />
              </div>
              <p aria-hidden="true" className="mt-5 font-display text-[0.9rem] font-bold text-[#8fd36f] tabular-nums">0{i + 1}</p>
              <h3 className="mt-1 font-display text-[1.25rem] leading-tight font-bold tracking-[-0.01em]">{sec.items[i]?.title}</h3>
              <p className="mt-2 text-[0.96rem] leading-[1.6] text-white/80">{sec.items[i]?.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
