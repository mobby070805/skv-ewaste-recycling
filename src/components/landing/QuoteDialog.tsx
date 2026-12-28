"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The quote form in a pop-up. Every "#quote" JumpLink on the page (hero,
 * header, section buttons, closing section) opens it instead of
 * scrolling; a visit that arrives with #quote in the address opens it too.
 * Closes with the × button, Escape or a click on the dimmed backdrop.
 */
export function QuoteDialog({ title, children }: { title: string; children: ReactNode }) {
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
      const link = (e.target as Element | null)?.closest?.('[data-jump="quote"], a[href="#quote"]');
      if (!link) return;
      e.preventDefault();
      open();
    };
    const onClose = () => {
      document.documentElement.style.overflow = "";
    };
    document.addEventListener("click", onClick);
    dialog.addEventListener("close", onClose);
    if (window.location.hash === "#quote") open();
    return () => {
      document.removeEventListener("click", onClick);
      dialog.removeEventListener("close", onClose);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      id="quote"
      aria-labelledby="quote-title"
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
        <h2 id="quote-title" className="pr-10 font-display text-[1.45rem] leading-tight font-extrabold tracking-[-0.02em] sm:text-[1.55rem]">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
