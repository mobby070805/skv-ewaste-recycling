import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/skv-logo.webp";
import { ThankYouName } from "@/components/thank-you/ThankYouName";
import { WhatsAppBrandLogo } from "@/components/ui/BrandLogos";
import { CalendarCheckIcon, CheckCircleIcon, DocumentIcon, PhoneIcon, TruckIcon } from "@/components/ui/Icons";
import { Eyebrow, bg, container, primaryBtn } from "@/components/ui/Section";
import { getSettings, whatsappLink } from "@/lib/settings";

/**
 * Where a sent lead form lands: /thank-you from the site's forms, /lp/thank-you
 * from the ad pages (two addresses so Google Ads can count ad leads on their
 * own). Both are noindex and stay out of the sitemap. The ads one has the ad
 * pages' bare header (logo only) in place of the site menu.
 */

const steps = [
  {
    Icon: PhoneIcon,
    title: "We ring you back",
    body: "A coordinator calls the number you entered to go over what you have and where it is.",
  },
  {
    Icon: CalendarCheckIcon,
    title: "You choose a slot",
    body: "Pick a date and time that suits you, and we confirm the pickup on that same call.",
  },
  {
    Icon: TruckIcon,
    title: "Our crew collects",
    body: "The team arrives at your door, loads the items and gives you a list of everything taken.",
  },
  {
    Icon: DocumentIcon,
    title: "Records follow",
    body: "Once the items are processed, your recycling certificate is sent for your files.",
  },
];

export async function ThankYouView({ ads = false }: { ads?: boolean }) {
  const s = await getSettings();
  return (
    <>
      {ads && (
        <header className="border-b border-[#ebe8e0] bg-white">
          <div className="mx-auto flex h-14 w-full max-w-[76rem] items-center px-5 sm:h-16 sm:px-8 lg:h-[4.6rem]">
            <Image src={logo} alt={s.legalName} priority unoptimized className="h-8 w-auto sm:h-9 lg:h-10" />
          </div>
        </header>
      )}
      <main id="main">
        <section aria-labelledby="thanks-heading" className={`${bg.ivory} pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24`}>
          <div className={`${container} flex flex-col items-center text-center`}>
            <span className="grid size-16 place-items-center rounded-full bg-[#e5f3d7] text-[#2f8a1b] sm:size-20">
              <CheckCircleIcon className="size-9 sm:size-11" strokeWidth={1.8} />
            </span>
            <Eyebrow className="mt-6">Request received</Eyebrow>
            <h1
              id="thanks-heading"
              className="mt-3 font-display text-[clamp(2.1rem,1.3rem+3vw,3.6rem)] leading-[1.08] font-extrabold tracking-[-0.025em] text-balance text-[#141414]"
            >
              <ThankYouName />
            </h1>
            <p className="mt-4 max-w-[36rem] text-[1.05rem] leading-[1.65] text-[#2b2b2b]">
              Your pickup request is with the SKV team now. Keep your phone close: we&rsquo;ll call you shortly to
              confirm the details.
            </p>

            <ol className="mt-12 grid w-full max-w-[64rem] gap-4 text-left sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {steps.map(({ Icon, title, body }, i) => (
                <li key={title} className="rounded-[0.9rem] border border-[#e6e2d6] bg-white p-5 sm:p-6">
                  <span className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-lg bg-[#eef7e8] text-[#0a5c1f]">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-display text-[0.8rem] font-bold text-[#3d9f25]">Step {i + 1}</span>
                  </span>
                  <h2 className="mt-4 font-display text-[1.08rem] font-extrabold text-[#141414]">{title}</h2>
                  <p className="mt-1.5 text-[0.94rem] leading-[1.55] text-[#474747]">{body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 w-full max-w-[40rem] rounded-[1rem] bg-[#1f4d2c] px-6 py-8 text-white sm:px-10">
              <h2 className="font-display text-[1.35rem] font-extrabold sm:text-[1.5rem]">Need to reach us sooner?</h2>
              <p className="mt-2 text-[0.98rem] leading-[1.6] text-white/80">Call or message us and quote the name you gave.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={s.phoneHref}
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#3d9f25] px-6 font-display text-[0.9rem] font-bold text-white transition-colors hover:bg-[#2f8a1b]"
                >
                  <PhoneIcon className="size-4" /> {s.phoneDisplay}
                </a>
                <a
                  href={whatsappLink(s, "Hello SKV, I just sent a pickup request on your website.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 font-display text-[0.9rem] font-bold text-[#01341c] transition-colors hover:bg-[#e6f2df]"
                >
                  <WhatsAppBrandLogo className="size-4" /> WhatsApp
                </a>
              </div>
            </div>

            <Link href="/" className={`${primaryBtn} mt-10`}>
              {ads ? "Visit the SKV website" : "Back to home"} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
