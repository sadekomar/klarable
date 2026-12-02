"use client";

import { useState } from "react";
import { Button } from "@/components/site/button";
import { LiveBlock, type CrewColour } from "@/components/crew/live-block";
import { CLOSING, CTA_HREF, CTA_LABEL } from "@/lib/copy";

// Closing: the block looks down at the button and perks up when you reach for it.
export function Closing({
  heading = CLOSING.heading,
  body = CLOSING.body,
  href = CTA_HREF,
  colour = "closer",
}: {
  heading?: string;
  body?: string;
  href?: string;
  colour?: CrewColour;
}) {
  const [near, setNear] = useState(false);
  return (
    <section aria-labelledby="closing-title" className="px-(--gutter) pb-(--section-md)">
      <div data-reveal className="mx-auto flex max-w-container-wide flex-col items-center gap-7 rounded-2xl border border-line bg-surface px-6 py-16 text-center sm:py-24">
        <LiveBlock expression={near ? "pleased" : "neutral"} gaze={near ? { x: 0, y: 1 } : null} colour={colour} burst={false} className="h-auto w-28 sm:w-36" title="Klarable crew block, pleased" />
        {/* COPY: draft */}
        <h2 id="closing-title" className="max-w-[18ch] font-display text-[clamp(2.25rem,1.5rem+3vw,4.25rem)] leading-[1.04] tracking-[-0.03em] text-balance">
          {heading}
        </h2>
        <p className="max-w-[46ch] text-lead text-text-2">{body}</p>
        {/* COPY: draft (CTA label) */}
        <span onPointerEnter={() => setNear(true)} onPointerLeave={() => setNear(false)} onFocus={() => setNear(true)} onBlur={() => setNear(false)}>
          <Button href={href}>{CTA_LABEL}</Button>
        </span>
        <p className="text-ui text-text-2">
          Or write to{" "}
          <a href={`mailto:${CLOSING.email}`} className="text-link underline underline-offset-2 select-all">
            {CLOSING.email}
          </a>
        </p>
      </div>
    </section>
  );
}
