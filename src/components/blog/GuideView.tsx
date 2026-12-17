import type { ComponentType, ReactNode, SVGProps } from "react";
import Image from "next/image";
import Link from "next/link";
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
import type { Guide, GuideBlock, GuideIcon } from "@/lib/guides";
import { getSettings } from "@/lib/settings";
import { site } from "@/lib/site";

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
        <Link key={key} href={m[3]} className={linkCls}>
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
          <Link
            href={s.cta.href}
            className="inline-flex h-11 items-center rounded-full bg-[#3d9f25] px-6 font-display text-[0.85rem] font-bold text-white transition-colors hover:bg-[#2f8a1b]"
          >
            {s.cta.label}
          </Link>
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

export function PromoCard({ p }: { p: Guide["promo"] }) {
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
      <Link
        href={p.cta.href}
        className="relative mt-5 flex h-12 items-center justify-center rounded-full bg-[#3d9f25] font-display text-[0.9rem] font-bold transition-colors hover:bg-[#2f8a1b]"
      >
        {p.cta.label}
      </Link>
      <p className="relative mt-3 text-center text-[0.75rem] text-white/60">
        {p.note}
      </p>
    </div>
  );
}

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
        <ul className="mt-3 flex flex-wrap gap-2">
          {assistants.map((a) => (
            <li key={a.name}>
              <a
                href={a.href}
                target="_blank"
                rel="noopener nofollow"
                aria-label={`Summarize with ${a.name}`}
                className="inline-flex h-9 items-center rounded-full border border-[#e6e3da] bg-white px-3.5 text-[0.8rem] font-semibold text-[#141414] transition-colors hover:border-[#3d9f25] hover:text-[#2f8a1b]"
              >
                {a.name}
              </a>
            </li>
          ))}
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

export function AuthorMark({ size }: { size: string }) {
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
              <AuthorMark size="size-11 text-[0.7rem]" />
              <div>
                <p>
                  by{" "}
                  <a
                    href="#author"
                    className="font-semibold text-[#2f8a1b] hover:text-[#141414]"
                  >
                    {author}
                  </a>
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

export function AuthorBox({ author, linkedin }: { author: Guide["author"]; linkedin?: string }) {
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
        <AuthorMark size="size-14 text-[0.85rem] sm:size-16" />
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

/** "Explore more from SKV": linked cards to related pages. */
export function ExploreMore({ items }: { items: Guide["related"] }) {
  if (items.length === 0) return null;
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
                  className="group flex h-full flex-col rounded-[1rem] border border-[#e6e3da] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(1,52,28,0.45)]"
                >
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
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export async function GuideView({ g }: { g: Guide }) {
  const settings = await getSettings();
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
        author: org,
        publisher: org,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        articleSection: g.category,
        wordCount: words,
        inLanguage: "en-IN",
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
    <>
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
                <PromoCard p={g.promo} />
                <ShareLinks url={url} title={g.title} brand={settings.name} />
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-5">
                <GuideToc items={toc} />
                <PromoCard p={g.promo} />
                <ShareLinks url={url} title={g.title} brand={settings.name} />
              </div>
            </aside>
          </div>
        </div>
      </div>

      <ExploreMore items={g.related} />
    </>
  );
}
