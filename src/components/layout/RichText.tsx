import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import type { BlocksContent } from "@strapi/blocks-react-renderer";
import { headingId, plainText } from "@/lib/rich-text";

/**
 * Renders rich text from the CMS (the legal pages) as plain HTML elements, so
 * the page's own stylesheet (.legal-body) styles it. Headings get ids from
 * their text for the "Contents" links; a quote block is shown as the address
 * card. Rendered on the server: no JavaScript is sent for it.
 */

type Inline = { type: "text"; text: string; bold?: boolean; italic?: boolean; underline?: boolean; code?: boolean } | { type: "link"; url: string; children: Inline[] };
type AnyBlock = { type: string; level?: number; format?: string; children?: unknown[] };

function renderInline(nodes: Inline[]): ReactNode {
  return nodes.map((n, i) => {
    if (n.type === "link") {
      const internal = n.url.startsWith("/") || n.url.startsWith("#");
      return internal ? (
        <Link key={i} href={n.url}>
          {renderInline(n.children)}
        </Link>
      ) : (
        <a key={i} href={n.url} {...(n.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {renderInline(n.children)}
        </a>
      );
    }
    // A new line inside a text becomes a line break.
    let node: ReactNode = n.text.split("\n").map((line, j) => (
      <Fragment key={j}>
        {j > 0 && <br />}
        {line}
      </Fragment>
    ));
    if (n.bold) node = <strong>{node}</strong>;
    if (n.italic) node = <em>{node}</em>;
    if (n.underline) node = <u>{node}</u>;
    if (n.code) node = <code>{node}</code>;
    return <Fragment key={i}>{node}</Fragment>;
  });
}

function renderBlock(b: AnyBlock, i: number): ReactNode {
  const kids = (b.children ?? []) as Inline[];
  switch (b.type) {
    case "heading": {
      const id = headingId(plainText(kids));
      if (b.level === 2) return <h2 key={i} id={id}>{renderInline(kids)}</h2>;
      if (b.level === 3) return <h3 key={i} id={id}>{renderInline(kids)}</h3>;
      return <h4 key={i} id={id}>{renderInline(kids)}</h4>;
    }
    case "list": {
      const items = (b.children ?? []) as AnyBlock[];
      const Tag = b.format === "ordered" ? "ol" : "ul";
      return (
        <Tag key={i}>
          {items.map((li, j) => (
            <li key={j}>{renderInline((li.children ?? []) as Inline[])}</li>
          ))}
        </Tag>
      );
    }
    case "quote":
      return (
        <address key={i} className="legal-card">
          {renderInline(kids)}
        </address>
      );
    case "paragraph":
    default:
      return <p key={i}>{renderInline(kids)}</p>;
  }
}

export function RichText({ content }: { content: BlocksContent }) {
  return <>{(content as unknown as AnyBlock[]).map(renderBlock)}</>;
}
