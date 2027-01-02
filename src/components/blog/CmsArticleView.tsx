import type { ComponentType, SVGProps } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { GuideToc } from "@/components/blog/GuideClient";
import {
  ArticleHero,
  AuthorBox,
  ExploreMore,
  FaqSection,
  GuideTable,
  PromoCard,
  ShareLinks,
  authorLd,
  frame,
} from "@/components/blog/GuideView";
import {
  BatteryIcon,
  DesktopIcon,
  FridgeIcon,
  LaptopIcon,
  MobileIcon,
  PrinterIcon,
  RecycleIcon,
  ServerIcon,
  TvIcon,
} from "@/components/ui/Icons";
import { container } from "@/components/ui/Section";
import { cmsBaseUrl, cmsImagesUnoptimized, getArticle, mediaUrl, type Article } from "@/lib/cms";
import { getAllArticles, teamAuthor, type Guide } from "@/lib/guides";
import { getSettings } from "@/lib/settings";
import { site } from "@/lib/site";

/**
 * A blog article written in the CMS rich-text editor, laid out like the
 * built-in guides (GuideView): hero with byline, an "In this page" sidebar
 * with an offer card and summarise/share links, FAQs as an accordion with
 * FAQPage data, the author box and related posts.
 *
 * The article's structure comes from its headings: text before the first H2
 * is the introduction (a list there becomes the key points), each H2 starts a
 * section, and an H2 called "FAQs" holds H3 questions with paragraph answers.
 * A paragraph written as a Markdown table (| a | b |) is shown as a table.
 */

type Node = BlocksContent[number];

/** Plain text of a block and everything inside it. */
function textOf(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as { text?: string; children?: unknown[] };
  if (typeof n.text === "string") return n.text;
  return (n.children ?? []).map(textOf).join("");
}

const isHeading = (b: Node, level: number) => b.type === "heading" && b.level === level;
const isFaqTitle = (t: string) => /^(faqs?|frequently asked questions)$/i.test(t.trim());

const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "section";

/** A Markdown table typed into one paragraph, as rows of cells; null if it isn't one. */
export function parseInlineTable(text: string): { head: string[]; rows: string[][] } | null {
  const t = text.trim();
  if (!t.startsWith("|") || !/\|\s*:?-{3,}:?\s*\|/.test(t)) return null;
  // Rows may be on separate lines or run together ("| a | b | | --- | --- |").
  const lines = t.includes("\n") ? t.split("\n") : [t];
  const cells = lines
    .flatMap((l) => l.split("|"))
    .map((c) => c.trim())
    .filter(Boolean);
  const sep = cells.findIndex((c) => /^:?-{3,}:?$/.test(c));
  if (sep <= 0) return null;
  const width = sep;
  const head = cells.slice(0, width);
  const rest = cells.slice(width * 2);
  if (!cells.slice(width, width * 2).every((c) => /^:?-{3,}:?$/.test(c))) return null;
  if (rest.length === 0 || rest.length % width !== 0) return null;
  const rows: string[][] = [];
  for (let i = 0; i < rest.length; i += width) rows.push(rest.slice(i, i + width));
  return { head, rows };
}

type Section = { id: string; title: string; blocks: Node[] };

/** Splits the body at its H2s and pulls out the FAQ section. */
function structure(body: BlocksContent) {
  const intro: Node[] = [];
  const sections: Section[] = [];
  let faqBlocks: Node[] | null = null;
  const used = new Set<string>(["faq", "author"]);
  let current: Node[] = intro;
  for (const b of body) {
    if (isHeading(b, 2)) {
      const title = textOf(b).trim();
      if (isFaqTitle(title)) {
        faqBlocks = [];
        current = faqBlocks;
        continue;
      }
      let id = slugify(title);
      for (let n = 2; used.has(id); n++) id = `${slugify(title)}-${n}`;
      used.add(id);
      const s: Section = { id, title, blocks: [] };
      sections.push(s);
      current = s.blocks;
      continue;
    }
    current.push(b);
  }

  // FAQs: each H3 is a question; the paragraphs under it are its answer.
  const faq: { question: string; answer: string }[] = [];
  const faqRest: Node[] = [];
  for (const b of faqBlocks ?? []) {
    if (isHeading(b, 3)) faq.push({ question: textOf(b).trim(), answer: "" });
    else if (faq.length > 0 && b.type === "paragraph") {
      const last = faq[faq.length - 1];
      last.answer = [last.answer, textOf(b).trim()].filter(Boolean).join(" ");
    } else faqRest.push(b);
  }
  const answered = faq.filter((f) => f.question && f.answer);
  // An FAQ section that isn't in question-and-answer form stays an ordinary section.
  if (faqBlocks && (answered.length === 0 || faqRest.length > 0)) {
    sections.push({ id: "faq", title: "FAQs", blocks: faqBlocks });
    return { intro, sections, faq: [] };
  }
  return { intro, sections, faq: answered };
}

/** Blocks in order, with Markdown-table paragraphs drawn as tables. */
function Blocks({ blocks }: { blocks: Node[] }) {
  const out: React.ReactNode[] = [];
  let run: Node[] = [];
  const flush = () => {
    if (run.length > 0)
      out.push(
        <div key={`r${out.length}`} className="mt-5">
          <ArticleBody content={run} unoptimizedImages={cmsImagesUnoptimized} mediaBase={cmsBaseUrl} />
        </div>,
      );
    run = [];
  };
  for (const b of blocks) {
    const table = b.type === "paragraph" ? parseInlineTable(textOf(b)) : null;
    if (table) {
      flush();
      out.push(<GuideTable key={`t${out.length}`} head={table.head} rows={table.rows} />);
    } else run.push(b);
  }
  flush();
  return <>{out}</>;
}

/** The introduction; its first list is shown as the key points. */
function Intro({ blocks }: { blocks: Node[] }) {
  const at = blocks.findIndex((b) => b.type === "list");
  if (at < 0) return <Blocks blocks={blocks} />;
  return (
    <>
      <Blocks blocks={blocks.slice(0, at)} />
      <aside
        aria-label="Key points"
        className="mt-7 rounded-[1rem] border-l-4 border-[#3d9f25] bg-[#f4f8f1] px-6 py-5 text-[1.02rem]"
      >
        <p className="font-display font-bold text-[#141414]">Key points</p>
        <div className="-mt-2">
          <ArticleBody content={[blocks[at]]} unoptimizedImages={cmsImagesUnoptimized} mediaBase={cmsBaseUrl} />
        </div>
      </aside>
      <Blocks blocks={blocks.slice(at + 1)} />
    </>
  );
}

/** Icon for the drawn cover, picked from the title. */
const coverIcons: [RegExp, ComponentType<SVGProps<SVGSVGElement>>][] = [
  [/\b(tv|television|crt)s?\b/i, TvIcon],
  [/\blaptops?\b/i, LaptopIcon],
  [/\b(phones?|mobiles?)\b/i, MobileIcon],
  [/\bbatter(y|ies)\b/i, BatteryIcon],
  [/\bprinters?\b/i, PrinterIcon],
  [/\bservers?\b/i, ServerIcon],
  [/\b(computers?|desktops?|monitors?)\b/i, DesktopIcon],
  [/\b(fridges?|refrigerators?|appliances?|ac|washing)\b/i, FridgeIcon],
];

/** Drawn cover for an article with no uploaded image: an icon and a small fact card. */
function DrawnCover({ title, facts }: { title: string; facts: string[] }) {
  const Icon = coverIcons.find(([re]) => re.test(title))?.[1] ?? RecycleIcon;
  return (
    <div className="relative aspect-[16/11] bg-[#01341c]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_28%_30%,rgba(61,159,37,0.55),transparent_60%),linear-gradient(#ffffff0d_1px,transparent_1px),linear-gradient(90deg,#ffffff0d_1px,transparent_1px)] bg-[size:auto,40px_40px,40px_40px]"
      />
      <div className="absolute top-1/2 left-[30%] grid aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/10 ring-1 ring-white/20">
        <Icon aria-hidden="true" className="size-1/2 text-[#a6dd86]" />
      </div>
      <ul className="absolute right-[6%] bottom-[8%] w-[46%] space-y-2 rounded-[0.9rem] bg-white p-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
        {facts.map((f) => (
          <li key={f} className="flex items-center gap-2 text-[0.78rem] font-semibold text-[#141414] sm:text-[0.85rem]">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#3d9f25]" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Service pages that fill the related cards when there are too few other posts. */
const servicePages: Guide["related"] = [
  {
    tag: "Chennai service",
    title: "E-Waste Recycling in Chennai",
    body: "Doorstep collection and authorised recycling of old electronics for homes and businesses.",
    href: "/chennai/e-waste-recycling-service",
  },
  {
    tag: "Chennai service",
    title: "Corporate E-Waste Recycling",
    body: "Office and IT clearances collected, with data erased and the rest recycled.",
    href: "/chennai/corporate-e-waste-recycling-service",
  },
  {
    tag: "Company",
    title: "About SKV",
    body: "Who we are, how we work and the certifications behind our recycling.",
    href: "/about",
  },
];

const promo: Guide["promo"] = {
  title: "Old electronics?",
  highlight: "We collect them.",
  body: "Working or dead, one device or a whole office. We collect, erase and recycle.",
  tiles: [
    { icon: "laptop", label: "Working" },
    { icon: "recycle", label: "Dead" },
    { icon: "battery", label: "Batteries" },
    { icon: "erase", label: "Drives" },
  ],
  cta: { label: "Book a pickup", href: "/contact" },
  note: "Doorstep pickup across Chennai",
};

export async function CmsArticleView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a: Article | null = await getArticle(slug);
  if (!a) notFound();
  const [settings, all] = await Promise.all([getSettings(), getAllArticles()]);

  const url = `${site.url}/blog/${a.slug}`;
  const { intro, sections, faq } = structure(a.body ?? []);
  const words = (a.body ?? []).map(textOf).join(" ").split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.round(words / 200));
  const toc = [
    ...sections.map((s) => ({ id: s.id, title: s.title })),
    ...(faq.length > 0 ? [{ id: "faq", title: "FAQs" }] : []),
  ];
  const named = a.authorName && a.authorName.trim() !== teamAuthor.name;
  const author: Guide["author"] = named
    ? { ...teamAuthor, name: a.authorName!.trim(), role: settings.legalName, bio: teamAuthor.bio }
    : teamAuthor;
  const linkedin = settings.social.find((l) => l.label === "LinkedIn")?.href;
  const related = all
    .filter((r) => r.slug !== a.slug)
    .slice(0, 3)
    .map((r) => ({ tag: r.category?.name ?? "Guide", title: r.title, body: r.excerpt, href: `/blog/${r.slug}` }))
    .concat(servicePages)
    .slice(0, 3);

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
        headline: a.title,
        description: a.seo?.metaDescription || a.excerpt,
        image: a.cover ? mediaUrl(a.cover.url) : `${site.url}/og-image.jpg`,
        datePublished: a.publishedAt,
        dateModified: a.updatedAt,
        author: named ? (authorLd(author.name) ?? { "@type": "Person", name: author.name, url: `${url}#author` }) : org,
        publisher: org,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        ...(a.category ? { articleSection: a.category.name } : {}),
        wordCount: words,
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
          { "@type": "ListItem", position: 3, name: a.title, item: url },
        ],
      },
      ...(faq.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <ArticleHero title={a.title} author={author.name} updatedAt={a.updatedAt} readMinutes={readMinutes}>
        {a.cover ? (
          <Image
            src={mediaUrl(a.cover.url)}
            alt={a.cover.alternativeText ?? ""}
            width={a.cover.width}
            height={a.cover.height}
            unoptimized={cmsImagesUnoptimized}
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full"
          />
        ) : (
          <DrawnCover
            title={a.title}
            facts={[
              `${readMinutes} min read`,
              `${sections.length} sections`,
              ...(faq.length > 0 ? [`${faq.length} questions answered`] : []),
            ]}
          />
        )}
      </ArticleHero>

      <div className="bg-white">
        <div className={`${container} pt-10 pb-16 sm:pt-12 lg:pt-14 lg:pb-24`}>
          <div className={`${frame} grid gap-12 lg:grid-cols-[minmax(0,1fr)_19.5rem] xl:gap-20`}>
            <div className="min-w-0">
              {toc.length > 0 && (
                <div className="mb-10 lg:hidden">
                  <GuideToc items={toc} />
                </div>
              )}

              <article className="max-w-[46rem] text-[1.04rem] leading-[1.8] text-[#2b2b2b] sm:text-[1.08rem]">
                <Intro blocks={intro} />

                {sections.map((s) => (
                  <section key={s.id} aria-labelledby={s.id}>
                    <h2
                      id={s.id}
                      className="mt-14 scroll-mt-28 font-display text-[clamp(1.65rem,1.25rem+1.3vw,2.3rem)] leading-[1.15] font-extrabold tracking-[-0.02em] text-balance text-[#141414]"
                    >
                      {s.title}
                    </h2>
                    <Blocks blocks={s.blocks} />
                  </section>
                ))}

                {faq.length > 0 && <FaqSection faq={faq} />}

                <AuthorBox author={author} linkedin={linkedin} />
              </article>

              <div className="mt-12 space-y-8 lg:hidden">
                <PromoCard p={promo} image={a.cover ? { src: { src: mediaUrl(a.cover.url), width: a.cover.width, height: a.cover.height }, unoptimized: cmsImagesUnoptimized } : undefined} />
                <ShareLinks url={url} title={a.title} brand={settings.name} />
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-5">
                {toc.length > 0 && <GuideToc items={toc} />}
                <PromoCard p={promo} image={a.cover ? { src: { src: mediaUrl(a.cover.url), width: a.cover.width, height: a.cover.height }, unoptimized: cmsImagesUnoptimized } : undefined} />
                <ShareLinks url={url} title={a.title} brand={settings.name} />
              </div>
            </aside>
          </div>
        </div>
      </div>

      <ExploreMore items={related} slug={a.slug} />
    </>
  );
}
