"use client";

import { useEffect, useRef } from "react";

// Το enso κάτω δεξιά «ζωγραφίζεται» όσο ο επισκέπτης κατεβαίνει τη σελίδα.
export default function EnsoProgress() {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = document.documentElement;
      const max = Math.max(1, el.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0.08, el.scrollTop / max));
      ref.current?.style.setProperty("--p", `${Math.round(p * 360)}deg`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <img ref={ref} src="/enso.png" alt="" aria-hidden="true" className="enso-progress" />;
}
