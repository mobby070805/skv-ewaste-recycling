import Image from "next/image";
import type { ComponentProps } from "react";
import fallback from "@/assets/images/banner-recycling.webp";
import iso14001 from "@/assets/images/cert-iso14001.webp";
import iso9001 from "@/assets/images/cert-iso9001.webp";
import r2 from "@/assets/images/cert-r2.webp";
import tnpcb from "@/assets/images/cert-tnpcb.webp";
import { heroPicture } from "@/components/chennai/ChennaiSections";
import { cmsImagesUnoptimized, mediaUrl } from "@/lib/cms";
import type { ListedArticle } from "@/lib/guides";
import type { PillarContent } from "@/lib/pillar";
import { getIndustryPage, getServicePage, industryPageBase, servicePageBase } from "@/lib/service-pages";

type Picture = { src: ComponentProps<typeof Image>["src"]; unoptimized?: boolean; focus?: string };

/** The page behind a card, when it is one with a hero picture of its own. */
async function pageAt(href: string): Promise<PillarContent | null> {
  if (href.startsWith(servicePageBase)) return getServicePage(href.slice(servicePageBase.length));
  if (href.startsWith(industryPageBase)) return getIndustryPage(href.slice(industryPageBase.length));
  return null;
}

async function pictureFor(href: string, articles: ListedArticle[]): Promise<Picture> {
  const article = articles.find((a) => `/blog/${a.slug}` === href);
  if (article?.cover)
    return article.local
      ? { src: article.cover.url }
      : { src: mediaUrl(article.cover.url), unoptimized: cmsImagesUnoptimized };
  const page = await pageAt(href);
  if (!page) return { src: fallback };
  const picture = heroPicture(page.visual, page.path);
  // The drawn certificate reaches the top of its picture, so the wide crop keeps the top.
  return page.visual.photo === "certificate" && !page.visual.image ? { ...picture, focus: "object-top" } : picture;
}

/**
 * The banner of the page a card links to: a blog's cover, or the hero photo of
 * a service or industry page. The certifications page shows SKV's four marks,
 * as its hero is the same drawing as the certificate page's. Any other page
 * gets a general recycling photo. Decorative, because the card's title names the page.
 */
export async function CardPicture({ href, articles }: { href: string; articles: ListedArticle[] }) {
  if (href === "/certifications")
    return (
      <span className="grid aspect-[16/9] grid-cols-4 items-center gap-4 bg-[#eaf5e1] px-6">
        {[tnpcb, iso14001, iso9001, r2].map((mark) => (
          <span key={mark.src} className="relative block aspect-square rounded-full bg-white">
            <Image src={mark} alt="" fill sizes="80px" className="object-contain p-2" />
          </span>
        ))}
      </span>
    );
  const { src, unoptimized, focus = "object-center" } = await pictureFor(href, articles);
  return (
    <span className="relative block aspect-[16/9] overflow-hidden bg-[#f1f4ee]">
      <Image
        src={src}
        alt=""
        fill
        unoptimized={unoptimized}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none ${focus}`}
      />
    </span>
  );
}
