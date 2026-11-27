"use client";

import { useEffect } from "react";

const BUTTON_SELECTOR =
  'button, [role="button"], input[type="button"], input[type="submit"], input[type="reset"]';

/**
 * Global capture-phase guard that keeps all buttons visually identical
 * while preventing any button click, keyboard activation, or form submission
 * from executing in this frontend-only visual build.
 * Page navigation (<Link> / <a> without role="button") continues to work.
 */
export default function VisualOnlyGuard() {
  useEffect(() => {
    const handleClickCapture = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const buttonEl = target.closest(BUTTON_SELECTOR);
      if (buttonEl) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };

    const handleSubmitCapture = (event: SubmitEvent) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };

    const handleKeyDownCapture = (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = event.target as HTMLElement | null;
      if (!target) return;

      if (target.closest(BUTTON_SELECTOR)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };

    document.addEventListener("click", handleClickCapture, true);
    document.addEventListener("submit", handleSubmitCapture, true);
    document.addEventListener("keydown", handleKeyDownCapture, true);

    return () => {
      document.removeEventListener("click", handleClickCapture, true);
      document.removeEventListener("submit", handleSubmitCapture, true);
      document.removeEventListener("keydown", handleKeyDownCapture, true);
    };
  }, []);

  return null;
}
