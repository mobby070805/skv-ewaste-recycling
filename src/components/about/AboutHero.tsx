import Image from "next/image";
import Link from "next/link";
import team from "@/assets/images/pickup-team.webp";
import { PhoneIcon } from "@/components/ui/Icons";
import { Arrow, container, outlineBtn, primaryBtn } from "@/components/ui/Section";
import { getSection, paragraphs } from "@/lib/page-content";
import { fillDetails, getSettings } from "@/lib/settings";
import { JumpLink } from "@/components/ui/JumpLink";

/**
 * Opening of the About page: breadcrumb, H1 and introduction on the left, the
 * client-supplied pickup-team cut-out on a white panel on the right, and the
 * four published figures underneath. Copy follows SKV's existing About text.
 */
export async function AboutHero() {
  const [site, s] = await Promise.all([getSettings(), getSection("about", "about.hero")]);
  const { stats } = site;
  return (
    <section aria-labelledby="about-page-heading" className="relative overflow-hidden bg-[#faf8f3]">
      <div className={`${container} pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20`}>
        <nav aria-label="Breadcrumb" className="font-display text-[0.8rem] font-semibold text-[#474747]">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#0a5c1f]">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#9a9a9a]">
              /
            </li>
            <li aria-current="page" className="text-[#141414]">
              About
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-20">
          <div>
            <h1
              id="about-page-heading"
              className="font-display text-[clamp(2.2rem,1.3rem+3vw,4rem)] leading-[1.05] font-[760] tracking-[-0.02em] text-balance text-[#141414] max-sm:text-[2rem] max-sm:leading-[1.12]"
            >
              {s.heading}{" "}
              <span className="text-[#0a6a22]">{s.highlight}</span>
            </h1>
            <p className="mt-7 max-w-[38rem] text-[clamp(1.02rem,0.95rem+0.3vw,1.18rem)] leading-[1.7] text-[#2b2b2b]">
              {fillDetails(s.intro, site)}
            </p>
            {paragraphs(fillDetails(s.body, site)).map((p) => (
              <p key={p} className="mt-4 max-w-[38rem] text-[1rem] leading-[1.7] text-pretty text-[#474747]">
                {p}
              </p>
            ))}
            {/* Phones: only the main button. */}
            <div className="mt-9 flex flex-wrap gap-3">
              <JumpLink href={s.buttonLink} className={primaryBtn}>
                {s.button} <Arrow />
              </JumpLink>
              <a href={site.phoneHref} className={`${outlineBtn} max-sm:hidden`}>
                <PhoneIcon className="size-4" /> {site.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-0 rounded-[1.6rem] border border-dashed border-[#3d9f25]/30 sm:-inset-4"
            />
            <div className="relative overflow-hidden rounded-[1.25rem] bg-white shadow-[0_30px_60px_-36px_rgba(1,52,28,0.45)] ring-1 ring-[#01341c]/5">
              <Image
                src={team}
                alt="Two SKV collection staff in green caps and high-visibility vests loading old computers into an e-waste pickup truck"
                placeholder="blur"
                priority
                sizes="(min-width: 1024px) 44vw, 92vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 border-y border-[#dcd9d0] lg:mt-16 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end py-6 lg:py-8 ${
                i % 2 === 1 ? "border-l border-[#dcd9d0] pl-5 sm:pl-8" : "pr-4"
              } ${i >= 2 ? "border-t border-[#dcd9d0] lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l lg:pl-8" : ""
              } ${i > 0 ? "lg:pl-8 xl:pl-10" : ""}`}
            >
              <dt className="mt-2 text-[0.85rem] leading-snug font-medium text-[#474747] sm:text-[0.92rem]">
                {s.label}
              </dt>
              <dd className="font-display text-[clamp(2rem,1.4rem+2vw,3.1rem)] leading-none font-[760] tracking-[-0.025em] text-[#0a6a22]">
                {s.value}
                <span className="text-[#3d9f25]">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
