"use client";

import { useEffect, useState } from "react";

/** Toggles html[data-motion]; the "motionchange" event keeps every instance and the fields in sync. */
export default function MotionSwitch({ className = "" }: { className?: string }) {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const sync = () => setOn(document.documentElement.dataset.motion !== "off");
    sync();
    window.addEventListener("motionchange", sync);
    return () => window.removeEventListener("motionchange", sync);
  }, []);

  function toggle() {
    const next = on ? "off" : "on";
    document.documentElement.dataset.motion = next;
    try {
      localStorage.setItem("motion", next);
    } catch {}
    window.dispatchEvent(new Event("motionchange"));
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      suppressHydrationWarning
      className={`motion-switch group flex min-h-[44px] items-center gap-2 text-[15px] font-medium ${className}`}
    >
      Motion <span className={`switch-track group-hover:!border-mark ${on ? "motion-safe:group-hover:[&::after]:![transform:translateX(12px)]" : "motion-safe:group-hover:[&::after]:![transform:translateX(2px)]"}`} aria-hidden />
    </button>
  );
}
