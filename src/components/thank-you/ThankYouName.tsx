"use client";

import { useSyncExternalStore } from "react";

/** Where the lead form leaves the visitor's first name for the thank-you page (this tab only). */
export const THANKS_NAME_KEY = "skv-thanks-name";

const noSubscribe = () => () => {};
const savedName = () => {
  try {
    return (sessionStorage.getItem(THANKS_NAME_KEY) ?? "").slice(0, 40);
  } catch {
    return ""; // Storage blocked: thank them without a name.
  }
};

/** "Thank you, Priya!" when the form left a first name in this tab, otherwise "Thank you!". */
export function ThankYouName() {
  const name = useSyncExternalStore(noSubscribe, savedName, () => "");
  return <>Thank you{name ? `, ${name}` : ""}!</>;
}
