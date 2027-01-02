import Image from "next/image";
import Link from "next/link";
import { Arrow, container, Eyebrow, Heading, outlineBtn, sectionY } from "@/components/ui/Section";
import { cmsImagesUnoptimized, mediaUrl } from "@/lib/cms";
import { getAllArticles } from "@/lib/guides";
import { relatedGuides } from "@/lib/related-blogs";

/**
 * "From our blog": three guide cards on the page's own subject, then links to
 * any further guides on it (lib/related-blogs.ts). Only published guides show,
 * new ones appear by themselves, and the section is left out when there are none.
 */
export async function RelatedBlogs({ path, name = "", className = "bg-[#faf8f3]" }: { path: string; name?: string; className?: string }) {
  const { heading, cards: items, more } = relatedGuides(path, name, await getAllArticles());
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="related-blogs-heading" className={`${className} ${sectionY}`}>
      <div className={container}>
        <Eyebrow>From our blog</Eyebrow>
        <Heading id="related-blogs-heading" className="mt-4!">
          {heading}
        </Heading>
        <ul className="swipe-row mt-8 grid gap-5 md:grid-cols-3 lg:gap-6">
          {items.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/blog/${a.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1rem] border border-[#e6e3da] bg-white transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(1,52,28,0.45)]"
              >
                <span className="relative block aspect-[16/9] overflow-hidden bg-[#e5f3d7]">
                  {a.cover && (
                    <Image
                      src={a.local ? a.cover.url : mediaUrl(a.cover.url)}
                      alt={a.cover.alternativeText ?? ""}
                      fill
                      unoptimized={!a.local && cmsImagesUnoptimized}
                      sizes="(min-width: 768px) 31vw, 80vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  )}
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span
                    lang={/[\u0B80-\u0BFF]/.test(a.title) ? "ta" : undefined}
                    className="line-clamp-3 font-display text-[1.08rem] leading-snug font-extrabold tracking-[-0.01em] text-[#141414] group-hover:text-[#0a6a22]"
                  >
                    {a.title}
                  </span>
                  <span className="mt-auto pt-4 font-display text-[0.85rem] font-bold text-[#0a6a22]">
                    Read the guide <Arrow />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {more.length > 0 && (
          <ul aria-label="More guides" className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-1">
            {more.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${a.slug}`} className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-[#0a5c1f] underline underline-offset-4 hover:text-[#01341c]">
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-8 flex justify-center">
          <Link href="/blog" className={outlineBtn}>
            All guides <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
