import type { ReactNode } from "react";
import {
  FacebookBrandLogo,
  InstagramBrandLogo,
  LinkedInBrandLogo,
  WhatsAppBrandLogo,
} from "@/components/ui/BrandLogos";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Heading, Lede, bg, container, sectionY } from "@/components/ui/Section";
import { getSection, type Section } from "@/lib/page-content";
import { getSettings, whatsappLink, type Settings } from "@/lib/settings";

type Channel = { name: string; handle: string; action: string; href: string; logo: ReactNode; colour: string };

/** One card per platform SKV has a profile on (site settings, CMS), then WhatsApp. */
const channelsFor = (site: Settings, sec: Section): Channel[] => {
  const action = (name: string, fallback: string) => sec.items.find((i) => i.title === name)?.label || fallback;
  const profile = (label: string) => site.social.find((s) => s.label === label)?.href ?? "";
  /** The account name at the end of a profile address, e.g. ".../skvewasterecycling/" → "skvewasterecycling". */
  const handle = (label: string) => profile(label).replace(/\/+$/, "").split("/").pop() ?? "";
  return [
  {
    name: "LinkedIn",
    handle: site.legalName,
    action: action("LinkedIn", "Follow on LinkedIn"),
    href: profile("LinkedIn"),
    logo: <LinkedInBrandLogo className="size-12" />,
    colour: "#0A66C2",
  },
  {
    name: "Instagram",
    handle: `@${handle("Instagram")}`,
    action: action("Instagram", "Follow on Instagram"),
    href: profile("Instagram"),
    logo: <InstagramBrandLogo className="size-12" />,
    colour: "#C837AB",
  },
  {
    name: "Facebook",
    handle: handle("Facebook"),
    action: action("Facebook", "Follow on Facebook"),
    href: profile("Facebook"),
    logo: <FacebookBrandLogo className="size-12" />,
    colour: "#1877F2",
  },
  {
    name: "WhatsApp",
    handle: site.phoneDisplay,
    action: action("WhatsApp", "Chat on WhatsApp"),
    href: whatsappLink(site),
    logo: <WhatsAppBrandLogo className="size-12" />,
    colour: "#128C7E",
  },
  ].filter((c) => c.href);
};

/**
 * SKV's social profiles and WhatsApp, each with its own brand logo. The intro
 * follows the overview on SKV's LinkedIn company page.
 */
export async function FollowUs() {
  const [settings, sec] = await Promise.all([getSettings(), getSection("about", "about.follow-us")]);
  const channels = channelsFor(settings, sec);
  return (
    <section id="follow-us" aria-labelledby="follow-us-heading" className={`${bg.ivory} ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16 xl:gap-24`}>
        <div>
          <Eyebrow>{sec.eyebrow}</Eyebrow>
          <Heading id="follow-us-heading">
            {sec.heading} <span className="text-[#0a6a22]">{sec.highlight}</span>
          </Heading>
          <Lede>
            {sec.intro}
          </Lede>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {channels.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 80}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-[1rem] border border-[#e6e3da] bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_22px_44px_-28px_rgba(1,52,28,0.45)] sm:p-6"
                style={{ ["--brand" as string]: c.colour }}
              >
                <span className="flex items-center gap-4">
                  {c.logo}
                  <span className="min-w-0">
                    <span className="block font-display text-[1.1rem] leading-tight font-bold text-[#141414]">{c.name}</span>
                    <span className="mt-0.5 block text-[0.86rem] leading-snug break-words text-[#5e5e5e]">{c.handle}</span>
                  </span>
                </span>
                <span className="mt-5 inline-flex items-center gap-2 font-display text-[0.85rem] font-bold text-[var(--brand)]">
                  {c.action}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
