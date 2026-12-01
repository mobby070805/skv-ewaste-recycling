import type { BlocksContent } from "@strapi/blocks-react-renderer";

/**
 * Helpers for rich text written in the CMS (the legal pages): fill company
 * placeholders, give headings stable ids, and list the level-2 headings for a
 * table of contents.
 */

type Inline = { type: "text"; text: string; bold?: boolean; italic?: boolean; underline?: boolean } | { type: "link"; url: string; children: Inline[] };
type Block = BlocksContent[number];

/** Plain text of a block's inline children. */
export function plainText(children: readonly unknown[]): string {
  return (children as Inline[]).map((c) => (c.type === "text" ? c.text : plainText(c.children))).join("");
}

/** "13. Grievance Officer" → "grievance-officer" */
export const headingId = (text: string) =>
  text
    .replace(/^\s*\d+\.\s*/, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** The level-2 headings, numbers dropped, for the "Contents" list. */
export function contentsOf(content: BlocksContent): { id: string; title: string }[] {
  return content
    .filter((b) => b.type === "heading" && b.level === 2)
    .map((b) => {
      const text = plainText((b as { children: unknown[] }).children);
      return { id: headingId(text), title: text.replace(/^\s*\d+\.\s*/, "") };
    });
}

/** Applies `fill` to every text and link address in the content (e.g. to fill {email}). */
export function mapText(content: BlocksContent, fill: (s: string) => string): BlocksContent {
  const inline = (nodes: Inline[]): Inline[] =>
    nodes.map((n) => (n.type === "text" ? { ...n, text: fill(n.text) } : { ...n, url: fill(n.url), children: inline(n.children) }));
  const block = (b: Block): Block => {
    const kids = (b as { children?: unknown[] }).children;
    if (!kids) return b;
    if (b.type === "list") return { ...b, children: (b.children as Block[]).map(block) } as Block;
    return { ...b, children: inline(kids as Inline[]) } as Block;
  };
  return content.map(block);
}
