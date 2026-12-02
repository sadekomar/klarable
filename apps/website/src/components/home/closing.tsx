"use client";

import { useState } from "react";
import { ContactButton } from "@/components/site/contact-button";
import { LiveBlock, type CrewColour } from "@/components/crew/live-block";
import { CLOSING } from "@/lib/copy";

// Closing: the block looks down at the button when you reach for it, watches the panel while it's open, and is
// done (no burst) when you copy the email.
export function Closing({
  heading = CLOSING.heading,
  body = CLOSING.body,
  topic = "Klarable",
  colour = "closer",
}: {
  heading?: string;
  body?: string;
  topic?: string;
  colour?: CrewColour;
}) {
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const expression = copied ? "done" : near || open ? "pleased" : "neutral";
  return (
    <section aria-labelledby="closing-title" className="px-(--gutter) pb-(--section-md)">
      <div data-reveal className="mx-auto flex max-w-container-wide flex-col items-center gap-7 rounded-2xl border border-line bg-surface px-6 py-16 text-center sm:py-24">
        <LiveBlock expression={expression} gaze={near || open ? { x: 0, y: 1 } : null} colour={colour} burst={false} className="h-auto w-28 sm:w-36" title="Klarable crew block" />
        {/* COPY: draft */}
        <h2 id="closing-title" className="max-w-[18ch] font-display text-[clamp(2.25rem,1.5rem+3vw,4.25rem)] leading-[1.04] tracking-[-0.03em] text-balance">
          {heading}
        </h2>
        <p className="max-w-[50ch] text-lead text-text-2">{body}</p>
        <span onPointerEnter={() => setNear(true)} onPointerLeave={() => setNear(false)} onFocus={() => setNear(true)} onBlur={() => setNear(false)}>
          <ContactButton
            topic={topic}
            onOpenChange={setOpen}
            onCopied={() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1400);
            }}
          />
        </span>
      </div>
    </section>
  );
}
