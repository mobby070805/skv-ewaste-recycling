import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/skv-logo.webp";
import { FacebookBrandLogo, InstagramBrandLogo, LinkedInBrandLogo } from "@/components/ui/BrandLogos";
import { EnquiryPopup } from "@/components/layout/EnquiryPopup";
import { container } from "@/components/ui/Section";
import {
  certifications,
  footerCompanyLinks,
  serviceNames,
  servicePath,
} from "@/lib/site";
import { getSettings } from "@/lib/settings";

/** SKV's profiles, each in its platform's own colours. */
const socialLogos: Record<string, (p: { className?: string }) => React.JSX.Element> = {
  Facebook: FacebookBrandLogo,
  Instagram: InstagramBrandLogo,
  LinkedIn: LinkedInBrandLogo,
};

const heading = "font-display text-[0.7rem] font-bold tracking-[0.08em] text-[#0a5c1f] uppercase";
const linkCls = "inline-block py-1.5 text-[0.94rem] text-[#3c4a43] transition-colors hover:text-[#3d9f25] lg:py-0";

/** The footer lists only the four main services (same as the Core Services section). */
const coreServices = serviceNames.filter((name) =>
  ["E-Waste Recycling", "IT Office Demolition", "HDD Degaussing", "IT Asset Recovery"].includes(name),
);

/** An item with no page of its own yet has no href and shows as plain text; add one when its page is live. */
/** Phones show four links per column: "desktopOnly" ones and Home (the logo links home) are hidden there. */
const usefulLinks: { label: string; href?: string; desktopOnly?: boolean }[] = [
  { label: "What We Recycle", href: "/services" },
  { label: "IT Asset Management", href: "/chennai/it-asset-disposition", desktopOnly: true },
  { label: "Data Destruction", href: "/chennai/hard-disk-shredding" },
  { label: "Recycling Process", desktopOnly: true },
  { label: "Locations", href: "/contact" },
  { label: "FAQs" },
];

export async function Footer() {
  const site = await getSettings();
  return (
    <>
      <footer className="border-t border-[#e6e3da] bg-[#faf8f3] text-[#14231d]">
        <div className={`${container} py-16 lg:py-20`}>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="col-span-2 lg:col-span-4">
              <Link
                href="/"
                aria-label={`${site.name} — home`}
                className="inline-block"
              >
                <Image src={logo} alt={site.legalName} sizes="220px" className="h-10 w-auto" />
              </Link>
              <p className="mt-6 max-w-[24rem] text-[0.94rem] leading-[1.65] text-[#3c4a43]">
                Corporate e-waste collection, recycling, IT asset disposal, HDD
                degaussing and data destruction for businesses in Chennai and
                Mumbai.
              </p>
              <p className="mt-5 flex items-center gap-3 font-display text-[0.78rem] font-bold text-[#14231d]">
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#5bbd3c]" />
                {certifications.join(" · ")} certified
              </p>
            </div>

            <nav aria-label="Footer — services" className="col-span-2 sm:col-span-1 lg:col-span-3">
              <h2 className={heading}>Services</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 sm:block sm:space-y-0.5 lg:mt-5 lg:space-y-3">
                {coreServices.map((name) => (
                  <li key={name}>
                    <Link href={servicePath[name]} className={linkCls}>
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer — company" className="lg:col-span-2">
              <h2 className={heading}>Company</h2>
              <ul className="mt-4 space-y-0.5 lg:mt-5 lg:space-y-3">
                {footerCompanyLinks.map((l) => (
                  <li key={l.href} className={l.label === "Home" ? "max-md:hidden" : ""}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer — useful links" className="lg:col-span-3">
              <h2 className={heading}>Explore</h2>
              <ul className="mt-4 space-y-0.5 lg:mt-5 lg:space-y-3">
                {usefulLinks.map((l) => (
                  <li key={l.label} className={l.desktopOnly ? "max-md:hidden" : ""}>
                    {l.href ? (
                      <Link href={l.href} className={linkCls}>
                        {l.label}
                      </Link>
                    ) : (
                      <span className="inline-block py-1.5 text-[0.94rem] text-[#3c4a43] lg:py-0">{l.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-[#e6e3da] pt-8 text-[0.85rem] text-[#5a6660] md:flex-row md:items-center md:justify-between">
            <p>© 2026 {site.legalName} All rights reserved.</p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-4">
              {/* Phones: social icons on their own row, the two links together below. */}
              <li className="max-md:basis-full">
                <ul aria-label="Follow us" className="flex gap-2.5">
                  {site.social.map((s) => {
                    const Logo = socialLogos[s.label];
                    return (
                      <li key={s.label}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`SKV on ${s.label}`}
                          title={s.label}
                          className="grid size-11 place-items-center rounded-full transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d9f25]"
                        >
                          <Logo className="size-8" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#3d9f25]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-use" className="hover:text-[#3d9f25]">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
      <EnquiryPopup />
    </>
  );
}
