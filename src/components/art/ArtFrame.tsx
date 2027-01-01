"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Holds one animated illustration. Its motion is CSS only (see "Animated
 * illustrations" in globals.css); this pauses it while it is off screen, so
 * a page with many drawings only ever animates the ones being looked at.
 */
export function ArtFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("art-idle", !e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`art ${className}`}>
      {children}
    </div>
  );
}
