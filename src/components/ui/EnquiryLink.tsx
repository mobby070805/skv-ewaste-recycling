"use client";

import type { ReactNode } from "react";
import { JumpLink } from "@/components/ui/JumpLink";

export const SELECT_SERVICE_EVENT = "skv:select-service";

/**
 * Link to the enquiry form that also pre-selects a service in it.
 */
export function EnquiryLink({
  service,
  className = "",
  children,
  ariaLabel,
  href = "#enquiry",
}: {
  service?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  /** Form to jump to; defaults to the enquiry form on the page. */
  href?: string;
}) {
  return (
    <JumpLink
      href={href}
      aria-label={ariaLabel}
      className={className}
      onJump={() => {
        if (service) {
          window.dispatchEvent(
            new CustomEvent(SELECT_SERVICE_EVENT, { detail: service }),
          );
        }
      }}
    >
      {children}
    </JumpLink>
  );
}
