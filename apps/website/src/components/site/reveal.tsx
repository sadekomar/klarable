"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Reveals every [data-reveal] element once, as it enters the viewport (motion/README.md: animate-enter, once).
 *  Reduced motion is handled by the tokens: the animation runs in 1 ms. */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.dataset.in = "";
          el.classList.add("animate-enter");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]); // re-scan after client navigation, or the new page's sections stay hidden
  return null;
}
