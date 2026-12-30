"use client";

import { useEffect } from "react";
import { SELECT_SERVICE_EVENT } from "@/components/ui/EnquiryLink";
import { mainServices } from "@/lib/site";

/** On a main service's own page, preselects that service in the form pop-up. Place it after the form. */
export function PageService() {
  useEffect(() => {
    const service = mainServices.find((m) => m.path === window.location.pathname);
    if (service) window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: service.name }));
  }, []);
  return null;
}
