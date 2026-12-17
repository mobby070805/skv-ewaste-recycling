/**
 * Reads a guide section's body as written in the CMS (Markdown) into the
 * blocks GuideView lays out. Blocks are separated by blank lines:
 *
 * - `### Heading` is a subheading
 * - lines starting with `- ` are a list
 * - `> **Label** text` is a highlighted note (the bold start is its label)
 * - a `| table |` with a header row, optionally followed by `Table: caption`
 * - `{{steps}}` on its own marks where the "how it works" card goes
 * - anything else is a paragraph
 *
 * Text keeps its **bold** and [link](/address) marks; GuideView renders them.
 */

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; label: string; text: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  /** Where the guide's "how it works" card goes. */
  | { type: "steps" };

const chunks = (md: string) =>
  md
    .replace(/\r\n?/g, "\n")
    .split(/\n[ \t]*\n/)
    .map((c) => c.trim())
    .filter(Boolean);

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

function block(chunk: string): GuideBlock {
  const lines = chunk.split("\n").map((l) => l.trim());
  if (chunk === "{{steps}}") return { type: "steps" };
  if (lines.length === 1 && chunk.startsWith("### ")) return { type: "h3", text: chunk.slice(4).trim() };
  if (lines.every((l) => l.startsWith("- "))) return { type: "ul", items: lines.map((l) => l.slice(2).trim()) };
  if (chunk.startsWith(">")) {
    const text = lines.map((l) => l.replace(/^>\s?/, "")).join(" ").trim();
    const m = /^\*\*(.+?)\*\*\s*([\s\S]*)$/.exec(text);
    return m ? { type: "callout", label: m[1].trim(), text: m[2].trim() } : { type: "callout", label: "", text };
  }
  if (chunk.startsWith("|")) {
    const rows = lines.filter((l) => l.startsWith("|")).map(cells);
    const body = rows.slice(1).filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c)));
    const caption = lines.find((l) => l.startsWith("Table:"))?.slice(6).trim();
    return { type: "table", head: rows[0] ?? [], rows: body, ...(caption ? { caption } : {}) };
  }
  return { type: "p", text: lines.join(" ") };
}

/** A section body in blocks. */
export const parseGuideBody = (md: string): GuideBlock[] => chunks(md).map(block);

/** Plain paragraphs (the guide's intro). */
export const parseParagraphs = (md: string): string[] => chunks(md).map((c) => c.split("\n").map((l) => l.trim()).join(" "));
