"use client";

// The owner's evening (PAGE.md 5.5, COPY.md 7): the panel of five sites at 18:30 beside sheet K-02, linked both ways
// (hover or tap a row and its site is ringed on the plan, and the other way round). Remind is the one control: it
// sends the reminder, the clock jumps 22 minutes, Maadi's report lands at 18:52, a light blue unit is lowered into
// its slot on the plan, and the Chaser lays today's unit into the band's empty slot (CREW-LIFE.md 8.9, 8.11). Tower
// B's row reads the shared report, so an edit made in Try it is what the owner sees.
import { useCallback, useEffect, useRef, useState } from "react";
import { CrewStage, crewBus } from "../crew";
import { Sheet, hhmm, onSiteOf, sampleDay, useReport, useWall, type OwnerSiteKey, type SampleDate } from "../foundation";
import { OWNER } from "./copy";
import { KeyPlan, type EveningState } from "./key-plan";
import styles from "./owner.module.css";

/** The Chaser's relief hop (0.12 H, then happy) plays before it lays today's unit. */
const LANDS_AFTER = 1400;
const LAYS_AFTER = 700;

/** Maadi first (the one the owner looks for), then the sites that have sent, in the sample's order. */
const ROWS = [...sampleDay.ownerSites].sort((a, b) => Number(a.sent !== null) - Number(b.sent !== null));

export function OwnerLive({ date }: { date: SampleDate }) {
  const report = useReport();
  const wall = useWall();
  const [state, setState] = useState<EveningState>("waiting");
  const [hot, setHotState] = useState<OwnerSiteKey | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  // Lighting a site also turns the Chaser's eyes to it on the plan for a moment (a look event, CREW-LIFE.md 8.1).
  const setHot = useCallback((k: OwnerSiteKey | null) => {
    setHotState(k);
    const at = k ? gridRef.current?.querySelector(`[data-site="${k}"]`) : null;
    if (at) crewBus.emit({ type: "look", at });
  }, []);
  const timers = useRef<number[]>([]);
  const lateRef = useRef<SVGGElement>(null);
  const remindRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const refocus = useRef<"panel" | "remind" | null>(null);

  // The pressed control goes away, so focus moves somewhere sensible: the panel after Remind, Remind after Reset.
  useEffect(() => {
    const to = refocus.current === "remind" ? remindRef.current : refocus.current === "panel" ? panelRef.current : null;
    refocus.current = null;
    to?.focus({ preventScroll: true });
  }, [state]);

  // When today's unit touches the band, the light blue unit on the plan cures to stone, so one light blue unit
  // stays in view (CREW-LIFE.md 8.11).
  const [cured, setCured] = useState(false);
  useEffect(() => wall.onLaid("owner", (what) => what === "today" && setCured(true)), [wall]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const remind = useCallback(() => {
    clear();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.activeElement === remindRef.current) refocus.current = "panel";
    setState("reminded");
    crewBus.emit({ type: "remind" });
    const after = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, still ? 0 : ms));
    after(LANDS_AFTER, () => {
      setState("sent");
      crewBus.emit({ type: "reminded" });
      after(LAYS_AFTER, () => void wall.fill("owner"));
    });
  }, [wall]);

  const reset = useCallback(() => {
    clear();
    refocus.current = "remind";
    setCured(false);
    setState("waiting");
    wall.empty("owner");
  }, [wall]);

  // The Chaser's eyes go to the button when a fine pointer comes near it.
  const lookAtRemind = () => {
    if (remindRef.current) crewBus.emit({ type: "look", at: remindRef.current });
  };

  const sentCount = sampleDay.ownerSites.filter((s) => s.sent !== null).length + (state === "sent" ? 1 : 0);
  const clock = state === "sent" ? sampleDay.clinicSentAt : sampleDay.ownerAt;
  const status = state === "waiting" ? OWNER.hint : state === "reminded" ? OWNER.status1 : OWNER.status2;

  return (
    <div ref={gridRef} className={styles.grid} data-state={state}>
      <div className={styles.left}>
        <div className={styles.over}>
          <p className={styles.status} aria-live="polite" data-step={state}>
            <span key={state}>{status}</span>
          </p>
          <span className={styles.sample}>{OWNER.sample}</span>
        </div>
        <div ref={panelRef} className={styles.panel} data-nosnippet="" tabIndex={-1}>
          <div className={styles.head}>
            <p className={styles.when}>
              <span>
                {date.short} · <span key={clock} className={styles.swap}>{hhmm(clock)}</span>
              </span>
              {state === "sent" && <span className={styles.jump}>{OWNER.timeJump}</span>}
            </p>
            <p className={styles.count}>
              <span key={sentCount} className={styles.swap}>
                {OWNER.sitesSent(sentCount)}
              </span>
            </p>
          </div>
          <ul className={styles.rows}>
            {ROWS.map((s) => {
              const late = s.sent === null;
              const people = s.key === "tower" ? onSiteOf(report) : s.people;
              const line = !late
                ? OWNER.sentRow(s.sent, people)
                : state === "sent"
                  ? OWNER.sentRow(sampleDay.clinicSentAt, people)
                  : state === "reminded"
                    ? OWNER.reminded
                    : OWNER.notSent;
              return (
                <li
                  key={s.key}
                  className={styles.row}
                  data-hot={hot === s.key || undefined}
                  data-late={(late && state !== "sent") || undefined}
                  data-landed={(late && state === "sent") || undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHot(s.key)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setHot(null)}
                  onClick={(e) => {
                    if ((e.target as Element).closest("button")) return;
                    setHot(hot === s.key ? null : s.key);
                  }}
                >
                  <span className={styles.glyph} aria-hidden="true" />
                  <span className={styles.site}>{s.name}</span>
                  <span className={styles.line}>
                    <span key={line} className={styles.swap}>
                      {line}
                    </span>
                  </span>
                  {late && state === "waiting" && (
                    <button
                      ref={remindRef}
                      type="button"
                      className={styles.remind}
                      aria-label={OWNER.remindName}
                      onClick={remind}
                      onPointerEnter={(e) => e.pointerType === "mouse" && lookAtRemind()}
                      onFocus={lookAtRemind}
                    >
                      {OWNER.remind}
                    </button>
                  )}
                  {late && state === "sent" && (
                    <button type="button" className={styles.reset} onClick={reset}>
                      {OWNER.reset}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className={styles.after} data-show={state === "sent" || undefined}>
          {state === "sent" && (
            <a className={styles.cta} href="#book">
              {OWNER.cta}
            </a>
          )}
        </div>
      </div>

      <div className={styles.sheetCol}>
        <Sheet sheet="K-02" drawing="Key plan" date={date} zones={6} className={styles.sheet}>
          <figure className={styles.figure}>
            <KeyPlan hot={hot} onHot={setHot} state={state} cured={cured} lateRef={lateRef} />
            <figcaption className={styles.note}>{OWNER.planNote}</figcaption>
          </figure>
        </Sheet>
      </div>

      <div className={styles.crew}>
        <CrewStage id="owner" members={["chaser"]} height={48} phoneHeight={44} band="owner" anchor="right" lookAt={lateRef} />
      </div>
    </div>
  );
}
