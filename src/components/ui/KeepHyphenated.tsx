/** Keeps hyphenated words such as "E-Waste" on one line, so a heading never breaks as "E- / Waste". */
export function KeepHyphenated({ text }: { text: string }) {
  return text.split(/(\s+)/).map((part, i) =>
    part.includes("-") ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
