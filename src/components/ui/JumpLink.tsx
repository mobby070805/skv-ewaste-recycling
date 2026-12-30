"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { formPopupId, isFormSection } from "@/lib/form-popup";
import { cleanHref, jumpTarget } from "@/lib/href";

/** Scrolls to a section and moves keyboard focus there, without adding "#…" to the address. */
function jump(id: string) {
  // A booking button: the form pop-up opens itself (EnquiryPopup).
  if (isFormSection(id) && document.getElementById(formPopupId)) return;
  const el = document.getElementById(id);
  // A pop-up form (QuoteDialog) opens itself.
  if (!el || el instanceof HTMLDialogElement) return;
  el.scrollIntoView();
  if (!el.hasAttribute("tabindex")) {
    el.tabIndex = -1;
    el.style.outline = "none";
  }
  el.focus({ preventScroll: true });
}

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> & {
  href: string;
  onJump?: () => void;
  /** Contents lists stay real links, so search engines can still read them; the address stays clean. */
  contents?: boolean;
};

/**
 * Site rule (Devakar, 28 Dec 2026): no link may put "#" in the address. A
 * jump to a section of the same page is a button that scrolls; anything else
 * is a normal link with its "#…" part removed. Use it wherever an address may
 * be an in-page one, including addresses typed in the CMS.
 *
 * Buttons that point at a page's form, or at the Contact page, open the form
 * as a pop-up (lib/form-popup.ts).
 */
export function JumpLink({ href, onJump, contents = false, className = "", children, ...rest }: Props) {
  const id = jumpTarget(href);
  if (id && !contents) {
    return (
      <button
        type="button"
        data-jump={id}
        aria-label={rest["aria-label"]}
        className={`cursor-pointer ${className}`}
        onClick={() => {
          onJump?.();
          jump(id);
        }}
      >
        {children}
      </button>
    );
  }
  return (
    <a
      {...rest}
      href={id ? `#${id}` : cleanHref(href)}
      data-form-popup={!id && cleanHref(href) === "/contact" ? "" : undefined}
      className={className}
      onClick={(e: MouseEvent) => {
        onJump?.();
        if (!id || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        jump(id);
      }}
    >
      {children}
    </a>
  );
}
