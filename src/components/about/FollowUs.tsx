import type { ReactNode } from "react";
import {
  FacebookBrandLogo,
  InstagramBrandLogo,
  LinkedInBrandLogo,
  WhatsAppBrandLogo,
} from "@/components/ui/BrandLogos";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Heading, Lede, bg, container, sectionY } from "@/components/ui/Section";
import { site, whatsappHref } from "@/lib/site";

const profile = (label: string) => site.social.find((s) => s.label === label)?.href ?? "";

type Channel = { name: string; handle: string; action: string; href: string; logo: ReactNode; colour: string };

const channels: Channel[] = [
  {
    name: "LinkedIn",
    handle: site.legalName,
    action: "Follow on LinkedIn",
    href: profile("LinkedIn"),
    logo: <LinkedInBrandLogo className="size-12" />,
    colour: "#0A66C2",
  },
  {
    name: "Instagram",
    handle: "@skvewasterecycling",
    action: "Follow on Instagram",
    href: profile("Instagram"),
    logo: <InstagramBrandLogo className="size-12" />,
    colour: "#C837AB",
  },
  {
    name: "Facebook",
    handle: "skvewasterecyclingpvtltd",
    action: "Follow on Facebook",
    href: profile("Facebook"),
    logo: <FacebookBrandLogo className="size-12" />,
    colour: "#1877F2",
  },
  {
    name: "WhatsApp",
    handle: site.phoneDisplay,
    action: "Chat on WhatsApp",
    href: whatsappHref(),
    logo: <WhatsAppBrandLogo className="size-12" />,
    colour: "#128C7E",
  },
];

/**
 * SKV's social profiles and WhatsApp, each with its own brand logo. The intro
 * follows the overview on SKV's LinkedIn company page.
 */
export function FollowUs() {
  return (
    <section id="follow-us" aria-labelledby="follow-us-heading" className={`${bg.ivory} ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16 xl:gap-24`}>
        <div>
          <Eyebrow>Follow SKV</Eyebrow>
          <Heading id="follow-us-heading">
            Stay connected with <span className="text-[#0a6a22]">SKV.</span>
          </Heading>
          <Lede>
            A government-authorised e-waste recycling and management company based in Chennai, we work with corporate
            offices, IT companies, banks, financial institutions and industry across India. Follow our pages for news and
            updates from the team.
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
