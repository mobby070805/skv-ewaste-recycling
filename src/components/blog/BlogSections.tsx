import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { bg, container } from "@/components/ui/Section";
import { cmsImagesUnoptimized, mediaUrl } from "@/lib/cms";
import { getAllArticles, type ListedArticle } from "@/lib/guides";
import { getSettings } from "@/lib/settings";

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
export const formatDate = (iso: string) => dateFmt.format(new Date(iso));

function Breadcrumbs({ current }: { current?: string }) {
  return (
    <nav aria-label="Breadcrumb" className="font-display text-[0.8rem] font-semibold text-[#5e5e5e]">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-[#2f8a1b]">
            Home
          </Link>
        </li>
        <li aria-hidden="true" className="text-[#a3a3a3]">
          /
        </li>
        {current ? (
          <>
            <li>
              <Link href="/blog" className="hover:text-[#2f8a1b]">
                Blog
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#a3a3a3]">
              /
            </li>
            <li aria-current="page" className="line-clamp-1 text-[#141414]">
              {current}
            </li>
          </>
        ) : (
          <li aria-current="page" className="text-[#141414]">
            Blog
          </li>
        )}
      </ol>
    </nav>
  );
}

/* ---------- Blog list ---------- */

export async function BlogHero() {
  const { name } = await getSettings();
  return (
    <section aria-labelledby="blog-heading" className={`${bg.ivory} pt-8 pb-10 sm:pt-10 lg:pt-12 lg:pb-12`}>
      <div className={container}>
        <Breadcrumbs />
        <div className="mt-8 max-w-[46rem] lg:mt-10">
          <h1
            id="blog-heading"
            className="font-display text-[clamp(2.2rem,1.3rem+3vw,4rem)] leading-[1.05] font-[760] tracking-[-0.02em] text-balance text-[#141414] max-sm:text-[2rem] max-sm:leading-[1.12]"
          >
            Guides and news on <span className="text-[#0a6a22]">{"e‑waste done right."}</span>
          </h1>
          <p className="mt-6 max-w-[38rem] text-[clamp(1.02rem,0.95rem+0.3vw,1.14rem)] leading-[1.7] text-[#2b2b2b]">
            Practical advice on recycling electronics, protecting data on old devices and clearing offices
            responsibly, from the team at {name}.
          </p>
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ a, index }: { a: ListedArticle; index: number }) {
  return (
    <Reveal as="li" delay={(index % 3) * 80}>
      <Link
        href={`/blog/${a.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-[1rem] border border-[#e6e3da] bg-white transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(1,52,28,0.45)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[radial-gradient(circle_at_30%_30%,#e5f3d7,#cfe5c4)]">
          {a.cover && (
            <Image
              src={a.local ? a.cover.url : mediaUrl(a.cover.url)}
              alt={a.cover.alternativeText ?? ""}
              fill
              unoptimized={!a.local && cmsImagesUnoptimized}
              sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-display text-[0.7rem] font-bold tracking-[0.08em] text-[#2f8a1b] uppercase">
            {a.category?.name ?? "Article"} <span className="text-[#a3a3a3]">·</span>{" "}
            <time dateTime={a.publishedAt} className="text-[#5e5e5e]">
              {formatDate(a.publishedAt)}
            </time>
          </p>
          <h2 className="mt-3 font-display text-[1.25rem] leading-snug font-extrabold tracking-[-0.01em] text-[#141414] group-hover:text-[#2f8a1b]">
            {a.title}
          </h2>
          <p className="mt-2 line-clamp-3 text-[0.95rem] leading-[1.6] text-[#474747]">{a.excerpt}</p>
          <span className="mt-auto pt-5 font-display text-[0.85rem] font-bold text-[#2f8a1b]">
            Read article <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/** The article grid; reads the CMS, so it streams in behind a placeholder. */
export async function ArticleList() {
  const articles = await getAllArticles();
  if (articles.length === 0) {
    return (
      <div className="rounded-[1rem] border border-dashed border-[#d6d3c9] bg-white p-10 text-center">
        <p className="font-display text-[1.2rem] font-bold text-[#141414]">New articles are on their way.</p>
        <p className="mt-2 text-[0.98rem] text-[#474747]">
          Meanwhile, see{" "}
          <Link href="/services" className="font-semibold text-[#2f8a1b] underline underline-offset-4">
            what we do
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="font-semibold text-[#2f8a1b] underline underline-offset-4">
            get in touch
          </Link>
          .
        </p>
      </div>
    );
  }
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {articles.map((a, i) => (
        <ArticleCard key={a.documentId} a={a} index={i} />
      ))}
    </ul>
  );
}

export function ArticleListSkeleton() {
  return (
    <ul aria-hidden="true" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {[0, 1, 2].map((i) => (
        <li key={i} className="h-[24rem] animate-pulse rounded-[1rem] bg-white/70" />
      ))}
    </ul>
  );
}

/* ---------- Single article (CmsArticleView.tsx) ---------- */

export function ArticleSkeleton() {
  return (
    <div aria-hidden="true" className={`${bg.ivory} pt-12 pb-24`}>
      <div className={`${container} mx-auto max-w-[48rem] space-y-4`}>
        <div className="h-4 w-32 animate-pulse rounded bg-[#e6e3da]" />
        <div className="h-12 w-full animate-pulse rounded bg-[#e6e3da]" />
        <div className="h-12 w-2/3 animate-pulse rounded bg-[#e6e3da]" />
      </div>
    </div>
  );
}
