"use client";
import { useEffect } from "react";

export default function HeaderScroll() {
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    // close the phone menu when a link inside it is chosen
    const close = (e: Event) => {
      if ((e.target as Element).closest("a")) header.querySelector("details")?.removeAttribute("open");
    };
    header.addEventListener("click", close);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "off";
    let last = scrollY, queued = false;
    const tick = () => {
      queued = false;
      const y = scrollY;
      if (y < 120 || y < last) header.removeAttribute("data-hidden");
      else if (y > last) header.setAttribute("data-hidden", "");
      last = y;
    };
    const onScroll = () => {
      if (!queued) { queued = true; requestAnimationFrame(tick); }
    };
    if (!still) addEventListener("scroll", onScroll, { passive: true });
    return () => {
      header.removeEventListener("click", close);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
