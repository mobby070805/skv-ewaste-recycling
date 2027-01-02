import type { ComponentType, ReactNode, SVGProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { CardPicture } from "@/components/blog/CardPicture";
import { CopyLinkButton, GuideToc } from "@/components/blog/GuideClient";
import { formatDate } from "@/components/blog/BlogSections";
import {
  FacebookBrandLogo,
  LinkedInBrandLogo,
  WhatsAppBrandLogo,
} from "@/components/ui/BrandLogos";
import {
  BatteryIcon,
  DriveEraseIcon,
  LaptopIcon,
  MailIcon,
  RecycleIcon,
  TagIcon,
} from "@/components/ui/Icons";
import { Eyebrow, container } from "@/components/ui/Section";
import { cmsImagesUnoptimized } from "@/lib/cms";
import { getAllArticles, type Guide, type GuideBlock, type GuideIcon } from "@/lib/guides";
import { getSettings } from "@/lib/settings";
import { site } from "@/lib/site";
import { authorProfile } from "@/lib/authors";
import { JumpLink } from "@/components/ui/JumpLink";
import { cleanHref } from "@/lib/href";
import { pagesForGuide } from "@/lib/related-blogs";
import { getPageNames } from "@/lib/service-pages";

/** Person data for a named author with a profile; undefined for the SKV team byline. */
export function authorLd(name: string) {
  const p = authorProfile(name);
  if (!p) return undefined;
  const image = p.photo.src.startsWith("http") ? p.photo.src : `${site.url}${p.photo.src}`;
  return { "@type": "Person", name, url: p.linkedin, sameAs: [p.linkedin], image };
}

/**
 * A long-form guide at /blog/<slug> (lib/guides.ts): hero with the title and
 * a drawn cover card, the article with a TL;DR, tables, callouts, a "how it
 * works" card and FAQs, and a sidebar with the contents, an offer card and
 * summarise/share links. Phones get the contents above the article and the
 * sidebar cards below it.
 */

const icons: Record<GuideIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  laptop: LaptopIcon,
  pricing: TagIcon,
  erase: DriveEraseIcon,
  recycle: RecycleIcon,
  battery: BatteryIcon,
};

export const hero = "font-[family-name:var(--font-hero)]";
/** Article and sidebar share one width with the hero, so their edges line up. */
export const frame = "mx-auto w-full max-w-[74rem]";
const linkCls =
  "font-semibold text-[#2f8a1b] underline decoration-[#3d9f25]/40 underline-offset-4 hover:text-[#141414] hover:decoration-[#141414]";

/** Renders **bold** and [text](href) inside a guide's text. */
function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = m.index;
    if (m[1])
      out.push(
        <strong key={key} className="font-bold text-[#141414]">
          {m[1]}
        </strong>,
      );
    else if (m[3].startsWith("/"))
      out.push(
        <Link key={key} href={cleanHref(m[3])} className={linkCls}>
          {m[2]}
        </Link>,
      );
    else
      out.push(
        <a
          key={key}
          href={m[3]}
          target="_blank"
          rel="noopener"
          className={linkCls}
        >
          {m[2]}
        </a>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

export function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <aside className="mt-7 rounded-[1rem] border-l-4 border-[#3d9f25] bg-[#f4f8f1] px-6 py-5 text-[1.02rem] leading-[1.75] text-[#2b2b2b]">
      <strong className="font-bold text-[#141414]">{label}</strong> {children}
    </aside>
  );
}

function StepsCard({ s }: { s: Guide["steps"] }) {
  return (
    <aside
      aria-label={s.label}
      className="relative mt-10 overflow-hidden rounded-[1.25rem] border border-[#e6e3da] bg-white p-6 shadow-[0_24px_50px_-34px_rgba(1,52,28,0.45)] sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-[radial-gradient(circle,#e5f3d7,transparent_70%)]"
      />
      <Eyebrow className="relative !text-[0.7rem]">{s.label}</Eyebrow>
      <p className="relative mt-2 font-display text-[1.45rem] leading-tight font-extrabold tracking-[-0.015em] text-[#141414] sm:text-[1.6rem]">
        {s.title}
      </p>
      <ol className="relative mt-6 grid gap-3 sm:grid-cols-3">
        {s.items.map((it) => {
          const Icon = icons[it.icon];
          return (
            <li key={it.title} className="rounded-[0.9rem] bg-[#faf8f3] p-5">
              <span className="grid size-10 place-items-center rounded-full bg-white text-[#2f8a1b] ring-1 ring-[#e6e3da]">
                <Icon className="size-5" />
              </span>
              <p className="mt-4 font-display text-[1rem] font-bold text-[#141414]">
                {it.title}
              </p>
              <p className="mt-1.5 text-[0.9rem] leading-[1.55] text-[#5e5e5e]">
                {it.body}
              </p>
            </li>
          );
        })}
      </ol>
      <div className="relative mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[#ecebe6] pt-5">
        <p className="font-display text-[1rem] font-bold text-[#141414]">
          {s.note}
        </p>
        <div className="flex flex-wrap items-center gap-4 sm:ml-auto">
          <JumpLink
            href={s.cta.href}
            className="inline-flex h-11 items-center rounded-full bg-[#3d9f25] px-6 font-display text-[0.85rem] font-bold text-white transition-colors hover:bg-[#2f8a1b]"
          >
            {s.cta.label}
          </JumpLink>
          <Link
            href={s.link.href}
            className="font-display text-[0.88rem] font-bold text-[#2f8a1b] hover:text-[#141414]"
          >
            {s.link.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

/** A comparison table, scrolling sideways on small screens. */
export function GuideTable({
  head,
  rows,
  caption,
}: {
  head: string[];
  rows: string[][];
  caption?: string;
}) {
  const b = { head, rows, caption };
  return (
        <figure className="mt-7">
          <div className="overflow-x-auto rounded-[0.9rem] border border-[#e6e3da]">
            <table className="w-full min-w-[34rem] border-collapse text-left text-[0.92rem] leading-[1.5]">
              <thead className="bg-[#faf8f3]">
                <tr>
                  {b.head.map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="px-4 py-3.5 font-display font-bold text-[#141414]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => (
                  <tr key={r[0]} className="border-t border-[#ecebe6]">
                    {r.map((c, i) =>
                      i === 0 ? (
                        <th
                          key={i}
                          scope="row"
                          className="px-4 py-3.5 align-top font-semibold text-[#141414]"
                        >
                          {c}
                        </th>
                      ) : (
                        <td
                          key={i}
                          className="px-4 py-3.5 align-top text-[#474747]"
                        >
                          {c}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.caption && (
            <figcaption className="mt-2.5 text-center text-[0.82rem] leading-snug text-[#6b6b6b]">
              {b.caption}
            </figcaption>
          )}
        </figure>
  );
}

function Block({ b, g }: { b: GuideBlock; g: Guide }) {
  switch (b.type) {
    case "p":
      return (
        <p className="mt-5">
          <Rich text={b.text} />
        </p>
      );
    case "h3":
      return (
        <h3 className="mt-9 font-display text-[1.3rem] leading-snug font-extrabold tracking-[-0.01em] text-[#141414]">
          {b.text}
        </h3>
      );
    case "ul":
      return (
        <ul className="mt-5 list-disc space-y-2.5 pl-6 marker:text-[#3d9f25]">
          {b.items.map((t) => (
            <li key={t} className="pl-1">
              <Rich text={t} />
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <Callout label={b.label}>
          <Rich text={b.text} />
        </Callout>
      );
    case "table":
      return <GuideTable head={b.head} rows={b.rows} caption={b.caption} />;
    case "steps":
      return <StepsCard s={g.steps} />;
  }
}

/** The sidebar call to action. With `image`, it shows only the post's banner and the button. */
export function PromoCard({
  p,
  image,
}: {
  p: Guide["promo"];
  image?: { src: Guide["hero"]; unoptimized?: boolean };
}) {
  // With the post's banner: the banner and the button only (Devakar, 2026-12-24).
  if (image) {
    return (
      <div className="overflow-hidden rounded-[1.1rem] border border-[#e6e3da] bg-white">
        <JumpLink href={p.cta.href} tabIndex={-1} aria-hidden="true" className="block">
          <Image
            src={image.src}
            alt=""
            unoptimized={image.unoptimized}
            sizes="(min-width: 1024px) 312px, 100vw"
            className="h-auto w-full"
          />
        </JumpLink>
        <div className="p-4">
          <JumpLink
            href={p.cta.href}
            className="flex h-12 items-center justify-center rounded-full bg-[#3d9f25] font-display text-[0.9rem] font-bold text-white transition-colors hover:bg-[#2f8a1b]"
          >
            {p.cta.label}
          </JumpLink>
        </div>
      </div>
    );
  }
  return (
    <div className="relative overflow-hidden rounded-[1.1rem] bg-[#01341c] p-6 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 size-56 rounded-full bg-[radial-gradient(circle,rgba(61,159,37,0.45),transparent_70%)]"
      />
      <p className="relative font-display text-[1.45rem] leading-tight font-extrabold tracking-[-0.015em]">
        {p.title} <span className="text-[#8fd16f]">{p.highlight}</span>
      </p>
      <p className="relative mt-2 text-[0.88rem] leading-[1.55] text-white/75">
        {p.body}
      </p>
      <ul className="relative mt-5 grid grid-cols-2 gap-2.5">
        {p.tiles.map((t) => {
          const Icon = icons[t.icon];
          return (
            <li
              key={t.label}
              className="flex flex-col items-center gap-2 rounded-[0.8rem] border border-white/12 bg-white/[0.06] px-2 py-3.5 text-center"
            >
              <Icon className="size-6 text-[#a6dd86]" />
              <span className="text-[0.78rem] font-semibold text-white/90">
                {t.label}
              </span>
            </li>
          );
        })}
      </ul>
      <JumpLink
        href={p.cta.href}
        className="relative mt-5 flex h-12 items-center justify-center rounded-full bg-[#3d9f25] font-display text-[0.9rem] font-bold transition-colors hover:bg-[#2f8a1b]"
      >
        {p.cta.label}
      </JumpLink>
      <p className="relative mt-3 text-center text-[0.75rem] text-white/60">
        {p.note}
      </p>
    </div>
  );
}

/** The assistants' own marks (paths from @lobehub/icons, MIT), on their brand colours. */
const assistantMarks: Record<string, { bg: string; fg: string; border?: boolean; d: string }> = {
  ChatGPT: { bg: "#ffffff", fg: "#000000", border: true, d: "M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" },
  Claude: { bg: "#D97757", fg: "#ffffff", d: "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" },
  Perplexity: { bg: "#000000", fg: "#ffffff", d: "M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z" },
  Grok: { bg: "#000000", fg: "#ffffff", d: "M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815" },
};

/** "Summarize with" links (the reader's own AI assistant) and share buttons. */
export function ShareLinks({
  url,
  title,
  brand,
}: {
  url: string;
  title: string;
  brand: string;
}) {
  const u = encodeURIComponent(url);
  const ask = encodeURIComponent(
    `Summarize this article from ${brand}: ${url}`,
  );
  const t = encodeURIComponent(title);
  const assistants = [
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${ask}` },
    { name: "Claude", href: `https://claude.ai/new?q=${ask}` },
    { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${ask}` },
    { name: "Grok", href: `https://grok.com/?q=${ask}` },
  ];
  const round =
    "grid size-10 place-items-center rounded-full border border-[#e6e3da] bg-white text-[#141414] transition-colors hover:border-[#3d9f25]";
  return (
    <div className="space-y-6">
      <div>
        <p className="font-display text-[0.9rem] font-bold text-[#141414]">
          Summarize with:
        </p>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {assistants.map((a) => {
            const m = assistantMarks[a.name];
            return (
              <li key={a.name}>
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener nofollow"
                  aria-label={`Summarize with ${a.name}`}
                  title={`Summarize with ${a.name}`}
                  style={{ backgroundColor: m.bg, color: m.fg }}
                  className={`grid size-11 place-items-center rounded-[0.75rem] transition-transform hover:-translate-y-0.5 ${m.border ? "border border-[#e6e3da]" : ""}`}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="currentColor" fillRule="evenodd">
                    <path d={m.d} />
                  </svg>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <p className="font-display text-[0.9rem] font-bold text-[#141414]">
          Share
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          <li>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${u}`}
              target="_blank"
              rel="noopener nofollow"
              aria-label="Share on Facebook"
              className={round}
            >
              <FacebookBrandLogo className="size-5" />
            </a>
          </li>
          <li>
            <a
              href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`}
              target="_blank"
              rel="noopener nofollow"
              aria-label="Share on X"
              className={round}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-[1.05rem]"
                fill="currentColor"
              >
                <path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.3l-4.9-6.4-5.6 6.4H2.2l7.2-8.3L1.8 3h6.4l4.4 5.9L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`}
              target="_blank"
              rel="noopener nofollow"
              aria-label="Share on LinkedIn"
              className={round}
            >
              <LinkedInBrandLogo className="size-5" />
            </a>
          </li>
          <li>
            <a
              href={`https://wa.me/?text=${t}%20${u}`}
              target="_blank"
              rel="noopener nofollow"
              aria-label="Share on WhatsApp"
              className={round}
            >
              <WhatsAppBrandLogo className="size-5" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:?subject=${t}&body=${u}`}
              aria-label="Share by email"
              className={round}
            >
              <MailIcon className="size-[1.1rem]" />
            </a>
          </li>
          <li>
            <CopyLinkButton url={url} className={round} />
          </li>
        </ul>
      </div>
    </div>
  );
}

/** The author's photo when we have one (lib/authors.ts), otherwise the SKV mark. */
export function AuthorMark({ size, name }: { size: string; name?: string }) {
  const profile = authorProfile(name);
  if (profile)
    return (
      <Image
        src={profile.photo}
        alt=""
        sizes="64px"
        className={`${size} shrink-0 rounded-full object-cover`}
      />
    );
  return (
    <span
      aria-hidden="true"
      className={`grid ${size} shrink-0 place-items-center rounded-full bg-[#01341c] font-display font-extrabold text-white`}
    >
      SKV
    </span>
  );
}

/** The hero: back link, title and byline beside the cover, on a faint grid. */
export function ArticleHero({
  title,
  author,
  updatedAt,
  readMinutes,
  children,
}: {
  title: string;
  author: string;
  updatedAt: string;
  readMinutes: number;
  /** The cover picture or card. */
  children: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-[#faf8f3] pt-8 pb-12 sm:pt-10 lg:pt-14 lg:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(#01341c0a_1px,transparent_1px),linear-gradient(90deg,#01341c0a_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10rem] size-[34rem] rounded-full bg-[radial-gradient(circle,#e5f3d7,transparent_68%)]"
      />
      <div className={`${container} relative`}>
        <div
          className={`${frame} grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14`}
        >
          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-display text-[0.95rem] font-bold text-[#2f8a1b] hover:text-[#141414]"
            >
              <span aria-hidden="true">‹</span> Blog
            </Link>
            <h1
              className={`${hero} mt-6 text-[clamp(2.1rem,1.4rem+2.4vw,3.4rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance text-[#141414] max-sm:text-[2rem] max-sm:leading-[1.14]`}
            >
              {title}
            </h1>
            <div className="mt-7 flex items-center gap-3 text-[0.9rem] leading-snug text-[#5e5e5e]">
              <AuthorMark size="size-11 text-[0.7rem]" name={author} />
              <div>
                <p>
                  by{" "}
                  <JumpLink
                    href="#author"
                    className="font-semibold text-[#2f8a1b] hover:text-[#141414]"
                  >
                    {author}
                  </JumpLink>
                </p>
                <p className="mt-0.5">
                  Updated on:{" "}
                  <time dateTime={updatedAt}>
                    {formatDate(updatedAt)}
                  </time>
                  <span aria-hidden="true" className="mx-2 text-[#b5b2a8]">
                    ·
                  </span>
                  <span className="whitespace-nowrap">{readMinutes} min read</span>
                </p>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-[1.25rem] shadow-[0_30px_60px_-32px_rgba(1,52,28,0.6)]">
            {children}
          </div>
        </div>
      </div>
    </header>
  );
}

/** Questions as an accordion; each question is an H3, matching the FAQPage data. */
export function FaqSection({ faq }: { faq: { question: string; answer: string }[] }) {
  return (
    <section aria-labelledby="faq">
      <h2
        id="faq"
        className="mt-14 scroll-mt-28 font-display text-[clamp(1.65rem,1.25rem+1.3vw,2.3rem)] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#141414]"
      >
        FAQs
      </h2>
      <div className="mt-4 border-t border-[#ecebe6]">
        {faq.map((f) => (
          <details
            key={f.question}
            className="group border-b border-[#ecebe6]"
          >
            <summary className="flex cursor-pointer list-none items-center gap-4 py-4.5 font-display text-[1rem] font-bold text-[#141414] [&::-webkit-details-marker]:hidden">
              <h3 className="flex-1">{f.question}</h3>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="pr-9 pb-5 text-[0.98rem] leading-[1.7] text-[#474747]">
              {f.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function AuthorBox({ author, linkedin: companyLinkedin }: { author: Guide["author"]; linkedin?: string }) {
  const linkedin = authorProfile(author.name)?.linkedin ?? companyLinkedin;
  return (
    <section
      id="author"
      aria-labelledby="author-heading"
      className="mt-14 scroll-mt-28 rounded-[1.1rem] bg-[#faf8f3] p-6 sm:p-8"
    >
      <Eyebrow>
        <span id="author-heading">About the author</span>
      </Eyebrow>
      <div className="mt-5 flex gap-5 border-t border-[#e6e3da] pt-6">
        <AuthorMark size="size-14 text-[0.85rem] sm:size-16" name={author.name} />
        <div className="min-w-0">
          <p className="font-display text-[1.1rem] font-extrabold text-[#141414]">
            {author.name}
          </p>
          <p className="text-[0.85rem] text-[#6b6b6b]">
            {author.role}
          </p>
          <p className="mt-3 text-[0.92rem] leading-[1.65] text-[#474747]">
            {author.bio}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href={author.moreHref}
              className="font-display text-[0.85rem] font-bold text-[#2f8a1b] hover:text-[#141414]"
            >
              {author.moreLabel} <span aria-hidden="true">→</span>
            </Link>
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 font-display text-[0.85rem] font-bold text-[#141414] hover:text-[#2f8a1b]"
              >
                <LinkedInBrandLogo className="size-5" /> LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * "Explore more from SKV": linked cards to related pages, then every other
 * service and industry page that shows this guide (lib/related-blogs.ts), so
 * the links always run both ways.
 */
export async function ExploreMore({ items, slug }: { items: Guide["related"]; slug: string }) {
  const [names, published] = await Promise.all([getPageNames(), getAllArticles()]);
  const pages = pagesForGuide(slug, published, names).filter((p) => !items.some((r) => r.href === p.href));
  if (items.length === 0 && pages.length === 0) return null;
  return (
    <section
      aria-labelledby="explore-heading"
      className="border-t border-[#ecebe6] bg-[#faf8f3] py-16 sm:py-20"
    >
      <div className={container}>
        <div className={frame}>
          <h2
            id="explore-heading"
            className="font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-extrabold tracking-[-0.02em] text-[#141414]"
          >
            Explore more from SKV
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[1rem] border border-[#e6e3da] bg-white transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(1,52,28,0.45)]"
                >
                  <CardPicture href={r.href} articles={published} />
                  <span className="flex flex-1 flex-col p-6">
                    <span className="w-fit rounded-full bg-[#f4f8f1] px-3 py-1 text-[0.72rem] font-semibold text-[#2f8a1b]">
                      {r.tag}
                    </span>
                    <span className="mt-4 font-display text-[1.2rem] leading-snug font-extrabold text-[#141414] group-hover:text-[#2f8a1b]">
                      {r.title}
                    </span>
                    <span className="mt-2 text-[0.92rem] leading-[1.6] text-[#474747]">
                      {r.body}
                    </span>
                    <span className="mt-auto pt-5 font-display text-[0.85rem] font-bold text-[#2f8a1b]">
                      Learn more <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {pages.length > 0 && (
            <>
              <h3 className="mt-10 font-display text-[1.1rem] font-extrabold text-[#141414]">Services related to this guide</h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {pages.map((p) => (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      className="inline-flex min-h-11 items-center rounded-full border border-[#d6d3c9] bg-white px-4 text-[0.9rem] font-semibold text-[#0a5c1f] transition-colors hover:border-[#0a5c1f]"
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export async function GuideView({ g }: { g: Guide }) {
  const settings = await getSettings();
  // A guide written in Tamil is marked as Tamil for browsers, screen readers and search engines.
  const tamil = /[\u0b80-\u0bff]/.test(g.title);
  const url = `${site.url}/blog/${g.slug}`;
  const toc = [
    ...g.sections.map((s) => ({ id: s.id, title: s.title })),
    { id: "faq", title: "FAQs" },
  ];
  const linkedin = settings.social.find((l) => l.label === "LinkedIn")?.href;
  const words = [
    g.tldr,
    ...g.intro,
    ...g.sections.flatMap((s) => [
      s.title,
      ...s.blocks.map((b) => JSON.stringify(b)),
    ]),
    ...g.faq.flatMap((f) => [f.question, f.answer]),
  ]
    .join(" ")
    .split(/\s+/).length;

  const org = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: settings.legalName,
    url: site.url,
    logo: `${site.url}/icon.png`,
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: g.title,
        description: g.metaDescription,
        image: g.hero.src.startsWith("http") ? g.hero.src : `${site.url}${g.hero.src}`,
        datePublished: g.publishedAt,
        dateModified: g.updatedAt,
        author: authorLd(g.author.name) ?? org,
        publisher: org,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        articleSection: g.category,
        wordCount: words,
        inLanguage: tamil ? "ta-IN" : "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${site.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${site.url}/blog`,
          },
          { "@type": "ListItem", position: 3, name: g.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: g.faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <div lang={tamil ? "ta" : undefined}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <ArticleHero
        title={g.title}
        author={g.author.name}
        updatedAt={g.updatedAt}
        readMinutes={g.readMinutes}
      >
        <Image
          src={g.hero}
          alt={g.heroAlt}
          unoptimized={g.uploaded && cmsImagesUnoptimized}
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="h-auto w-full"
        />
      </ArticleHero>

      <div className="bg-white">
        <div className={`${container} pt-10 pb-16 sm:pt-12 lg:pt-14 lg:pb-24`}>
          <div
            className={`${frame} grid gap-12 lg:grid-cols-[minmax(0,1fr)_19.5rem] xl:gap-20`}
          >
            <div className="min-w-0">
              <div className="mb-10 lg:hidden">
                <GuideToc items={toc} />
              </div>

              <article className="max-w-[46rem] text-[1.04rem] leading-[1.8] text-[#2b2b2b] sm:text-[1.08rem]">
                <Callout label="TL;DR:">
                  <Rich text={g.tldr} />
                </Callout>
                {g.intro.map((p) => (
                  <p key={p} className="mt-6">
                    <Rich text={p} />
                  </p>
                ))}

                {g.sections.map((s) => (
                  <section key={s.id} aria-labelledby={s.id}>
                    <h2
                      id={s.id}
                      className="mt-14 scroll-mt-28 font-display text-[clamp(1.65rem,1.25rem+1.3vw,2.3rem)] leading-[1.15] font-extrabold tracking-[-0.02em] text-balance text-[#141414]"
                    >
                      {s.title}
                    </h2>
                    {s.blocks.map((b, i) => (
                      <Block key={i} b={b} g={g} />
                    ))}
                  </section>
                ))}

                <FaqSection faq={g.faq} />

                <AuthorBox author={g.author} linkedin={linkedin} />

                <p className="mt-8 text-[0.8rem] leading-[1.6] text-[#8a8a8a]">
                  {g.disclaimer}
                </p>
              </article>

              <div className="mt-12 space-y-8 lg:hidden">
                <PromoCard p={g.promo} image={{ src: g.hero, unoptimized: g.uploaded && cmsImagesUnoptimized }} />
                <ShareLinks url={url} title={g.title} brand={settings.name} />
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-5">
                <GuideToc items={toc} />
                <PromoCard p={g.promo} image={{ src: g.hero, unoptimized: g.uploaded && cmsImagesUnoptimized }} />
                <ShareLinks url={url} title={g.title} brand={settings.name} />
              </div>
            </aside>
          </div>
        </div>
      </div>

      <ExploreMore items={g.related} slug={g.slug} />
    </div>
  );
}
