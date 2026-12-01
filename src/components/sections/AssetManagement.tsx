import Image from "next/image";
import tech from "@/assets/images/itam-server-tech.webp";
import buyback from "@/assets/images/svc-buyback.webp";
import { EnquiryLink } from "@/components/ui/EnquiryLink";
import { IconTile, type TileTone } from "@/components/ui/IconTile";
import { CalendarCheckIcon, DocumentIcon, ShieldIcon, UsersIcon } from "@/components/ui/Icons";
import { Arrow, Eyebrow, Heading, Lede, bg, container, primaryBtn, sectionY } from "@/components/ui/Section";
import { getSection } from "@/lib/page-content";

/** Icon and colour for each point, in order; the words come from the CMS. */
const looks: { Icon: typeof UsersIcon; tone: TileTone }[] = [
  { Icon: UsersIcon, tone: "teal" },
  { Icon: ShieldIcon, tone: "purple" },
  { Icon: CalendarCheckIcon, tone: "blue" },
  { Icon: DocumentIcon, tone: "peach" },
];

export async function AssetManagement() {
  const sec = await getSection("home", "home.asset-management");
  const steps = sec.items.map((it, i) => ({ ...it, ...looks[i % looks.length] }));
  return (
    <section id="it-asset-management" aria-labelledby="itam-heading" className={`${bg.ivory} ${sectionY}`}>
      <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24`}>
        <div>
          <Eyebrow>{sec.eyebrow}</Eyebrow>
          <Heading id="itam-heading">
            {sec.heading}
          </Heading>
          <Lede>
            {sec.intro}
          </Lede>

          <ol className="mt-8 grid grid-cols-2 gap-x-4 sm:mt-9 sm:gap-x-8">
            {steps.map((s) => (
              <li key={s.title} className="border-t border-[#dcd9d0] py-5 sm:py-6">
                <IconTile Icon={s.Icon} tone={s.tone} />
                <p className="mt-3 font-display text-[0.95rem] leading-snug font-bold text-[#141414] sm:mt-4 sm:text-[1.02rem]">{s.title}</p>
                <p className="mt-1.5 text-[0.82rem] leading-[1.5] text-[#474747] sm:text-[0.92rem] sm:leading-[1.6]">{s.body}</p>
              </li>
            ))}
          </ol>

          <EnquiryLink service="IT Asset Recovery" className={`${primaryBtn} mt-8 w-full max-lg:hidden sm:w-auto`}>
            {sec.button} <Arrow />
          </EnquiryLink>
        </div>

        <div className="relative sm:pb-14 lg:pb-16">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.6rem] sm:aspect-[5/4]">
            <Image
              src={tech}
              alt="Technician working on a server inside an equipment rack"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover object-[60%_45%]"
            />
          </div>
          <div className="absolute bottom-0 left-0 hidden w-[44%] overflow-hidden sm:block rounded-[0.6rem] border-[6px] border-[#faf8f3] shadow-[0_24px_40px_-24px_rgba(1,52,28,0.55)] sm:left-6 lg:-left-6 xl:-left-10">
            <div className="relative aspect-[4/3]">
              <Image
                src={buyback}
                alt="Laptop opened up for inspection and data erasure"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 20vw, 44vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        {/* Phones and tablets: the button closes the section, after the photo. */}
        <EnquiryLink service="IT Asset Recovery" className={`${primaryBtn} w-full sm:w-auto lg:hidden`}>
            {sec.button} <Arrow />
          </EnquiryLink>
      </div>
    </section>
  );
}
