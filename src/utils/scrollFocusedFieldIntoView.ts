import type { FocusEvent } from "react";

export function scrollFocusedFieldIntoView(
  event: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
) {
  if (typeof window === "undefined") return;
  const visualViewport = window.visualViewport;
  if (visualViewport && visualViewport.height < window.innerHeight * 0.75) {
    event.currentTarget.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}