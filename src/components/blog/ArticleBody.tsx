"use client";

import Image from "next/image";
import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import { cleanHref } from "@/lib/href";

/**
 * Renders an article's rich-text body from the CMS in the site's type styles.
 * A client component because the renderer is one.
 */
export function ArticleBody({
  content,
  unoptimizedImages,
  mediaBase,
}: {
  content: BlocksContent;
  unoptimizedImages: boolean;
  /** The CMS's address, for images uploaded inside the article. */
  mediaBase: string;
}) {
  return (
    <div className="text-[1.05rem] leading-[1.8] text-[#2b2b2b] sm:text-[1.1rem]">
      <BlocksRenderer
        content={content}
        blocks={{
          paragraph: ({ children }) => <p className="mt-5 first:mt-0">{children}</p>,
          heading: ({ children, level }) => {
            const cls = "font-display font-extrabold tracking-[-0.015em] text-[#141414] scroll-mt-28";
            if (level === 2) return <h2 className={`${cls} mt-12 text-[1.6rem] leading-tight sm:text-[1.85rem]`}>{children}</h2>;
            if (level === 3) return <h3 className={`${cls} mt-9 text-[1.3rem] leading-snug`}>{children}</h3>;
            return <h4 className={`${cls} mt-8 text-[1.1rem]`}>{children}</h4>;
          },
          list: ({ children, format }) =>
            format === "ordered" ? (
              <ol className="mt-5 list-decimal space-y-2 pl-6 marker:font-bold marker:text-[#2f8a1b]">{children}</ol>
            ) : (
              <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-[#3d9f25]">{children}</ul>
            ),
          "list-item": ({ children }) => <li className="pl-1">{children}</li>,
          quote: ({ children }) => (
            <blockquote className="mt-7 border-l-4 border-[#3d9f25] bg-[#f4f8f1] px-5 py-4 text-[#141414] italic">{children}</blockquote>
          ),
          code: ({ plainText }) => (
            <pre className="mt-6 overflow-x-auto rounded-lg bg-[#141414] p-4 text-[0.9rem] text-white">
              <code>{plainText}</code>
            </pre>
          ),
          image: ({ image }) => (
            <figure className="mt-8">
              <Image
                src={image.url.startsWith("http") ? image.url : `${mediaBase}${image.url}`}
                alt={image.alternativeText ?? ""}
                width={image.width}
                height={image.height}
                unoptimized={unoptimizedImages}
                sizes="(min-width: 768px) 720px, 100vw"
                className="h-auto w-full rounded-[0.9rem]"
              />
              {image.caption && <figcaption className="mt-2 text-center text-[0.9rem] text-[#5e5e5e]">{image.caption}</figcaption>}
            </figure>
          ),
          link: ({ children, url }) => (
            <a href={cleanHref(url)} className="font-semibold text-[#2f8a1b] underline underline-offset-4 hover:text-[#141414]">
              {children}
            </a>
          ),
        }}
        modifiers={{
          bold: ({ children }) => <strong className="font-bold text-[#141414]">{children}</strong>,
          italic: ({ children }) => <em>{children}</em>,
          underline: ({ children }) => <span className="underline">{children}</span>,
          strikethrough: ({ children }) => <s>{children}</s>,
          code: ({ children }) => <code className="rounded bg-[#f1efe7] px-1.5 py-0.5 text-[0.92em]">{children}</code>,
        }}
      />
    </div>
  );
}
