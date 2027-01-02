import type { ComponentType, SVGProps } from "react";
import { BuildingIcon, ClipboardCheckIcon, PinIcon, UsersIcon } from "@/components/ui/Icons";
import { container } from "@/components/ui/Section";
import { getSettings } from "@/lib/settings";

const icons: ComponentType<SVGProps<SVGSVGElement>>[] = [ClipboardCheckIcon, UsersIcon, BuildingIcon, PinIcon];

/** The figures from the site settings (CMS), up to four, in a light band under the hero scene. */
export async function CredibilityStrip() {
  const items = (await getSettings()).stats.slice(0, 4);
  return (
    <section aria-label="Credentials" className="bg-[#dcefcf] text-[#01341c]">
      <ul className={`${container} grid grid-cols-4 py-5 max-md:px-2`}>
        {items.map((s, i) => {
          const Icon = icons[i];
          return (
            <li
              key={s.label}
              className={`flex items-center justify-center gap-3 px-2 lg:gap-4 max-md:flex-col max-md:justify-start max-md:gap-1.5 max-md:px-1 max-md:text-center ${i > 0 ? "border-l border-[#01341c]/15" : ""}`}
            >
              <Icon className="size-7 shrink-0 text-[#0a6a22] lg:size-9" strokeWidth={1.4} />
              <div>
                <p className="font-[family-name:var(--font-hero)] text-[1.2rem] leading-none font-bold tracking-[-0.02em] md:text-[1.7rem]">
                  {s.value}
                  <span className="text-[#0a6a22]">{s.suffix}</span>
                </p>
                <p className="mt-1.5 text-[0.7rem] leading-snug text-[#2f4a39] md:text-[0.9rem]">{s.label}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
