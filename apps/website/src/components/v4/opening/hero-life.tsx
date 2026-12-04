"use client";

// The hero's client islands (PAGE.md 5.1 and 3). The crew is the crew package's: this file only hands it what to
// look at. HeroPaper is the PDF as a link to the sample report's pages; while a fine pointer reads one of its rows,
// the nearest crew member looks at that row (crewBus "look", 1.2 s), so the crew read along with the visitor.
import { useEffect, useRef, type ReactNode } from "react";
import { CrewStage, crewBus } from "../crew";

const PAPER = "[data-hero-paper]";

export function HeroPaper({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const last = useRef<Element | null>(null);
  const since = useRef(0);

  return (
    <a
      href={href}
      className={className}
      data-hero-paper=""
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const row = (e.target as Element).closest("[data-row], [data-page] > div");
        const now = performance.now();
        // One look per row, and at most one every 400 ms, so a pointer sweeping the page does not flick the eyes.
        if (!row || row === last.current || now - since.current < 400) return;
        last.current = row;
        since.current = now;
        crewBus.emit({ type: "look", at: row });
      }}
      onPointerLeave={() => {
        last.current = null;
      }}
    >
      {children}
    </a>
  );
}

/** The four on the hero band, eyes on the PDF; on phones the Closer alone (PAGE.md 3). */
export function HeroCrew() {
  const pdf = useRef<Element | null>(null);
  useEffect(() => {
    pdf.current = document.querySelector(PAPER);
  }, []);
  return (
    <CrewStage
      id="hero"
      members={["planner", "counter", "chaser", "closer"]}
      phoneMembers={["closer"]}
      height={52}
      phoneHeight={44}
      band="hero"
      anchor="left"
      lookAt={pdf}
      quietMs={6000}
    />
  );
}
