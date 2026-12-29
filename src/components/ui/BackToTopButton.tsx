"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const SHOW_AFTER_SCROLL_Y = 300;

/**
 * Floating 45x45 Back to Top button anchored to the bottom-right corner.
 * Appears smoothly after scrolling past 300px and scrolls back to the top when clicked.
 */
export function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsVisible(window.scrollY > SHOW_AFTER_SCROLL_Y);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleClick() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed right-6 bottom-6 z-50 inline-flex h-[45px] w-[45px] cursor-pointer items-center justify-center rounded-xl bg-[#5B5F66] text-white shadow-md transition-all duration-200 hover:bg-[#3F4349] ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
    </button>
  );
}
