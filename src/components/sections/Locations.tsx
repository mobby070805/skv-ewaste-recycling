import { GoogleGLogo, JustdialLogo } from "@/components/ui/GoogleLogos";
import { MailIcon, PhoneIcon } from "@/components/ui/Icons";
import { OfficeMap } from "@/components/ui/OfficeMap";
import { Eyebrow, Heading, Lede, bg, container, sectionY } from "@/components/ui/Section";
import { getSection } from "@/lib/page-content";
import { getSettings } from "@/lib/settings";

/**
 * The offices beside their map. `listings` (homepage) swaps the phone and
 * email for each office's Google and Justdial pages, which other pages show
 * in their own section (FindUsOnline).
 */
export async function Locations({ listings = false }: { listings?: boolean } = {}) {
  const [site, sec, find] = await Promise.all([getSettings(), getSection("home", "home.locations"), getSection("home", "home.find-us-online")]);
  const platforms = [
    { logo: <GoogleGLogo className="size-6" />, links: site.offices.flatMap((o) => (o.google ? [{ area: o.area, href: o.google }] : [])) },
    { logo: <JustdialLogo className="size-9" />, links: site.offices.flatMap((o) => (o.justdial ? [{ area: o.area, href: o.justdial }] : [])) },
  ].map((p, i) => ({ ...p, name: find.items[i]?.title ?? "", action: find.items[i]?.label ?? "" }));
  return (
    <section id="locations" aria-labelledby="locations-heading" className={`${bg.ivory} ${sectionY}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 xl:gap-20`}>
        <div>
          <Eyebrow>{sec.eyebrow}</Eyebrow>
          <Heading id="locations-heading">{sec.heading}</Heading>
          <Lede>{sec.intro}</Lede>
          {listings ? (
            <div id="find-us-online" className="mt-8 scroll-mt-28 border-t border-[#dcd9d0] pt-7 max-md:text-center">
              <h3 className="font-display text-[1.2rem] leading-snug font-extrabold text-[#141414]">
                {find.heading} <span className="text-[#0a6a22]">{find.highlight}</span>
              </h3>
              <ul className="mt-5 space-y-5">
                {platforms.map((p) => (
                  <li key={p.name}>
                    <p className="flex items-center gap-3 font-display text-[0.98rem] max-md:justify-center font-bold text-[#141414]">
                      <span className="grid size-10 place-items-center overflow-hidden rounded-[0.7rem] bg-white ring-1 ring-[#e2dfd6]">{p.logo}</span>
                      {p.name}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2 max-md:justify-center">
                      {p.links.map((l) => (
                        <li key={l.href}>
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`SKV ${l.area}: ${p.action} (opens in a new tab)`}
                            className="inline-flex min-h-11 items-center rounded-full border border-[#d6d3c9] bg-white px-4 text-[0.9rem] font-semibold text-[#0a5c1f] transition-colors hover:border-[#0a5c1f]"
                          >
                            {l.area}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <ul className="mt-9 space-y-4 font-display text-[0.98rem] font-bold text-[#141414]">
              <li>
                <a href={site.phoneHref} className="inline-flex min-h-11 items-center gap-3 hover:text-[#0a5c1f]">
                  <PhoneIcon className="size-5 text-[#0a5c1f]" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-3 hover:text-[#0a5c1f]">
                  <MailIcon className="size-5 text-[#0a5c1f]" />
                  {site.email}
                </a>
              </li>
            </ul>
          )}
        </div>

        <OfficeMap />
      </div>
    </section>
  );
}
