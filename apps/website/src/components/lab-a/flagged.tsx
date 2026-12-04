"use client";

import { FitWall } from "./fit-wall";
import { useFlag } from "./flags";
import { OwnerPanel } from "./owner";
import type { SampleDate } from "./sample-day";
import { TakenApart } from "./taken-apart";

// The parts of the page whose props follow a flag, so the toolbar can switch them live.

export function HeroWall() {
  const t1 = useFlag("t1");
  const tune = useFlag("tune") === "on";
  return <FitWall h={20} rows={2} topUnits={8} block={t1 === "b" ? "none" : "awake"} toothed fallback={520} tune={tune} className="la-hero-wall" />;
}

export function HeroWallPhone() {
  const t1 = useFlag("t1");
  return <FitWall h={14} rows={1} topUnits={t1 === "b" ? -5 : -3} block={t1 === "b" ? "none" : "awake"} toothed fallback={390} />;
}

export function FootCourse() {
  const on = useFlag("t10") === "on";
  return <FitWall h={18} rows={0} topUnits={on ? -1 : undefined} sky={false} block={on ? "drowsy" : "none"} fallback={560} />;
}

export function TakenApartLive({ date }: { date: SampleDate }) {
  const t5 = useFlag("t5") as "small" | "middle" | "large";
  return <TakenApart date={date} t5={t5} />;
}

export function OwnerLive({ date }: { date: SampleDate }) {
  return <OwnerPanel date={date} remind={useFlag("confirm") === "remind"} />;
}
