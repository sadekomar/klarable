"use client";

import { useEffect, useRef, useState } from "react";
import { AwakeBlock } from "./crew";

/**
 * The sign-off (round 3, replaces the footer wall): one awake block beside "Built one day at a time."
 * When the footer comes into view it blinks once, then closes its eyes for the night. Reduced motion: eyes closed.
 */
export function FootBlock() {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref} className="lb-foot-block" data-seen={seen} aria-hidden="true">
      <AwakeBlock width={38} blink={false} look={{ x: -0.6, y: 0.4 }} style={{ position: "relative" }} />
    </span>
  );
}
