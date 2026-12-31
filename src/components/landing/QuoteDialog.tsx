"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A lead form in a pop-up. On an ad page every "#quote" JumpLink (hero,
 * header, section buttons, closing section) opens it instead of
 * scrolling; a visit that arrives with #quote in the address opens it too.
 * The rest of the site uses it through components/layout/EnquiryPopup.tsx.
 * Closes with the × button, Escape or a click on the dimmed backdrop.
 */
export function QuoteDialog({
  title,
  children,
  id = "quote",
  triggers = '[data-jump="quote"], a[href="#quote"]',
}: {
  title: string;
  children: ReactNode;
  id?: string;
  /** CSS selector of the buttons and links that open it. */
  triggers?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const open = () => {
      if (!dialog.open) dialog.showModal();
      document.documentElement.style.overflow = "hidden";
      // Desktop only: on phones the keyboard would cover the form at once.
      if (window.matchMedia("(min-width: 768px)").matches) dialog.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.(triggers);
      // Ctrl/Cmd/Shift + click on a real link still opens its page in a new tab.
      if (!link || (link instanceof HTMLAnchorElement && (e.metaKey || e.ctrlKey || e.shiftKey))) return;
      e.preventDefault();
      open();
    };
    const onClose = () => {
      document.documentElement.style.overflow = "";
    };
    document.addEventListener("click", onClick);
    dialog.addEventListener("close", onClose);
    if (window.location.hash === `#${id}`) open();
    return () => {
      document.removeEventListener("click", onClick);
      dialog.removeEventListener("close", onClose);
      // Leaving the page (e.g. for the thank-you page): Back must not show it still open.
      dialog.close();
      document.documentElement.style.overflow = "";
    };
  }, [id, triggers]);

  return (
    <dialog
      ref={ref}
      id={id}
      aria-labelledby={`${id}-title`}
      // A click on the backdrop lands on the dialog itself, not its content.
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(27rem,calc(100%-1.5rem))] overflow-y-auto overscroll-contain rounded-[1.4rem] bg-white p-0 text-[#141414] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] backdrop:bg-[#01341c]/60 backdrop:backdrop-blur-[3px]"
    >
      <div className="h-1.5 bg-gradient-to-r from-[#01341c] via-[#0a5c1f] to-[#01341c]" />
      <div className="relative p-5 sm:p-7">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close"
          className="absolute top-3.5 right-3.5 grid size-9 place-items-center rounded-full bg-[#f1efe7] text-[#141414] transition-colors hover:bg-[#e5f3d7]"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="m4 4 8 8M12 4l-8 8" />
          </svg>
        </button>
        <h2 id={`${id}-title`} className="pr-10 font-display text-[1.45rem] leading-tight font-extrabold tracking-[-0.02em] sm:text-[1.55rem]">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
