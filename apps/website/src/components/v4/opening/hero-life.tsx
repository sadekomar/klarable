"use client";

// The hero's client islands (PAGE.md 5.1 and 3). The crew is the crew package's: this file only hands it what to
// look at and where on the band each member stands. HeroPaper is the PDF as a link to the sample report's pages;
// while a fine pointer reads one of its rows, the nearest crew member looks at that row (crewBus "look", 1.2 s), so
// the crew read along with the visitor.
//
// The one beat on load: today's unit is lowered into the band under the PDF (the band's own, 160 to 580 ms), then
// the Sent seal lands on the page with a small press (hero.module.css, from 600 ms), and as it lands the crew look
// at it. Reduced motion: no press, no look.
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { PHONE_QUERY, wallGeometry } from "../foundation";
import { CrewStage, crewBus } from "../crew";

const PAPER = "[data-hero-paper]";
/** When the seal's press lands (hero.module.css: 600 ms delay, its low point at 70% of 380 ms). */
const SEAL_LANDS = 870;

export function HeroPaper({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const last = useRef<Element | null>(null);
  const since = useRef(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => {
      const seal = document.querySelector(`${PAPER} i > [aria-hidden="true"]`);
      if (seal) crewBus.emit({ type: "look", at: seal });
    }, SEAL_LANDS);
    return () => window.clearTimeout(t);
  }, []);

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

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Stand each member on the band's bond: every body is centred on a unit of the band's top course (on phones, where a
 * body is exactly two units wide, on a joint), so blocks stand on blocks wherever the column falls. The wall's
 * x-origin is the viewport's left edge and the column is centred, so this is measured, not fixed. Desktop: Planner,
 * Counter and Chaser from the copy's left edge, two units apart; the Closer at the PDF's left foot, its shoulder
 * behind the paper's corner: the member who sends the report stands by it. Phone: the Closer alone, at the gutter,
 * its shoulder behind the paper's corner. Both eyes always stay clear of the paper. Until this runs, CSS puts them
 * within half a unit of the same places.
 */
function place(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>("[data-crew-stage]");
  const band = document.querySelector<HTMLElement>("#top [data-band='hero'][data-today]");
  const paper = document.querySelector<HTMLElement>(`${PAPER} [data-page]`);
  if (!stage || !band || !paper) return;
  const scale = matchMedia(PHONE_QUERY).matches ? "phone" : "desktop";
  const g = wallGeometry.GEOMETRY[scale];
  // course 1 (the top of a two-course band) starts half a step left; the centre of its unit k
  const j0 = wallGeometry.courseX0(1, g) + g.uw / 2;
  const at = (k: number) => j0 + k * g.step;
  // the first unit that keeps a body of width w right of x
  const from = (x: number, w: number) => Math.ceil((x + w / 2 - j0) / g.step);

  const bandLeft = band.getBoundingClientRect().left;
  const col = root.getBoundingClientRect().left - bandLeft;
  const paperLeft = paper.getBoundingClientRect().left - bandLeft;
  const members = Array.from(stage.querySelectorAll<HTMLElement>(":scope > [data-kind]"));
  for (const m of members) m.style.marginLeft = "0px";
  const shown = members.filter((m) => m.offsetWidth > 0);

  const centres = new Map<HTMLElement, number>();
  // the first of the three may stand up to a third of itself left of the copy's edge, never more
  let k = shown.length ? from(col - shown[0]!.offsetWidth / 3, shown[0]!.offsetWidth) : 0;
  for (const m of shown) {
    const w = m.offsetWidth;
    if (scale === "phone") {
      // the eyes span 0.45 of the body's width; a phone body is two units wide, so it sits on a joint, half a step on
      const joint = (x: number, round: (n: number) => number) => round((x - j0) / g.step - 0.5) + 0.5;
      centres.set(m, at(Math.max(joint(col + w / 2, Math.ceil), joint(paperLeft - 2 - w * 0.23, Math.floor))));
    } else if (m.dataset.kind === "closer") {
      // tucked behind the paper's corner as far as keeps both eyes clear of it
      centres.set(m, at(Math.max(k, Math.floor((paperLeft - 2 - w * 0.23 - j0) / g.step))));
    } else {
      centres.set(m, at(k));
      k += 2;
    }
  }
  // a flex row with no gap: each margin is the distance from the previous member's right edge
  let x = stage.getBoundingClientRect().left - bandLeft + (parseFloat(getComputedStyle(stage).paddingLeft) || 0);
  for (const m of shown) {
    const c = centres.get(m)!;
    const left = c - m.offsetWidth / 2;
    m.style.marginLeft = `${(left - x).toFixed(2)}px`;
    x = left + m.offsetWidth;
  }
}

/** The four on the hero band, eyes on the PDF; on phones the Closer alone (PAGE.md 3). */
export function HeroCrew({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const pdf = useRef<Element | null>(null);
  useEffect(() => {
    pdf.current = document.querySelector(PAPER);
  }, []);
  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const run = () => place(el);
    run();
    el.setAttribute("data-placed", "");
    // added before the engine's own resize listener (it loads later), so the engine re-reads the homes set here
    window.addEventListener("resize", run);
    void document.fonts?.ready.then(run);
    return () => window.removeEventListener("resize", run);
  }, []);
  return (
    <div ref={root} className={className}>
      <CrewStage
        id="hero"
        members={["planner", "counter", "chaser", "closer"]}
        phoneMembers={["closer"]}
        height={54}
        phoneHeight={36}
        band="hero"
        anchor="left"
        lookAt={pdf}
        quietMs={6000}
      />
    </div>
  );
}
