"use client";

// The owner's evening (PAGE.md 5.5, COPY.md 7): the panel of five sites at 18:30 beside sheet K-02, linked both ways
// (hover a row and its site is ringed on the plan, and the other way round). Open a site and its report unfolds in
// the row. Remind is the one control: it sends the reminder, the clock jumps 22 minutes, Maadi's report lands at
// 18:52 (the row's unit turns light blue), a light blue unit is lowered into Maadi's slot on the plan, and the
// Chaser hops, lays today's unit into the band's empty slot right beside it and pats it (CREW-LIFE.md 8.9, 8.11).
// Today's report stays light blue in the row and on the plan, with or without motion. The section is set so the
// panel, the plan and the Chaser fit one 900 px screen, so on a desktop all of it plays at once. On a phone the plan
// comes first, then the panel, the link to book and the Chaser on band 5, so Remind and its payoff share a screen;
// a small K-02 tag beside the status line shows Maadi land on the plan above. Clicking a site on the plan opens its
// report in the panel. Tower B's row reads the shared report, so an edit made in Try it is what the owner sees.
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { crewBus } from "../crew";
import {
  Sheet,
  equipmentOn,
  hhmm,
  onSiteOf,
  sampleDay,
  testLine,
  useReport,
  useWall,
  windLine,
  type OwnerSiteKey,
  type SampleDate,
} from "../foundation";
import { OwnerChaser, type ChaserHandle } from "./chaser";
import { OWNER, SITE_REPORTS } from "./copy";
import { KeyPlan, type EveningState } from "./key-plan";
import styles from "./owner.module.css";

/** After Remind, the report lands this much later (the 22 minutes, told quickly). */
const LANDS_AFTER = 1400;
/** The Chaser's relief hop plays before it lays today's unit. */
const LAYS_AFTER = 560;
/** The phone's K-02 tag steps back this long after the plan itself has shown Maadi land. */
const TAG_AFTER_PLAN = 1800;
/** A tap lights a row's site on the plan for this long. */
const TAP_RING = 1600;

// "See it with your own sites:" | "book a 30-minute demo". On a phone the head is a line over the pill, and the
// pill reads "Book a 30-minute demo".
const CTA_COLON = OWNER.cta.indexOf(":") + 1;
const CTA_HEAD = OWNER.cta.slice(0, CTA_COLON);
const CTA_TAIL = OWNER.cta.slice(CTA_COLON + 1);

/** The K-02 tag's unit: 1.9 : 1, soft top corners, tighter foot. */
const TAG_UNIT = "M9.6 3H30.4A2.6 2.6 0 0 1 33 5.6V18.9A1.1 1.1 0 0 1 31.9 20H8.1A1.1 1.1 0 0 1 7 18.9V5.6A2.6 2.6 0 0 1 9.6 3Z";

/** The panel's clock. When the time jumps, each digit that changes rolls up to its new value (18:30 to 18:52). */
function Clock({ value, from, roll }: { value: string; from: string; roll: boolean }) {
  return (
    <span className={styles.clock} data-roll={roll || undefined}>
      {value.split("").map((ch, i) => (
        <span key={i} className={styles.digit}>
          <span
            key={ch}
            className={styles.roll}
            data-changed={ch !== from[i] || undefined}
            style={{ animationDelay: `${i * 40}ms` }}
          >
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Maadi first (the one the owner looks for), then the sites that have sent, in the sample's order. */
const ROWS = [...sampleDay.ownerSites].sort((a, b) => Number(a.sent !== null) - Number(b.sent !== null));

/** Calls back once the element is at least `ratio` in view (now, or later). */
function whenInView(el: Element | null, ratio: number, fn: () => void) {
  if (!el) return () => {};
  if (typeof IntersectionObserver === "undefined") {
    fn();
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting && e.intersectionRatio >= ratio - 0.01)) {
        io.disconnect();
        fn();
      }
    },
    { threshold: [ratio] },
  );
  io.observe(el);
  return () => io.disconnect();
}

export function OwnerLive({ date }: { date: SampleDate }) {
  const report = useReport();
  const wall = useWall();
  const uid = useId();
  const [state, setState] = useState<EveningState>("waiting");
  const [hot, setHotState] = useState<OwnerSiteKey | null>(null);
  const [open, setOpen] = useState<OwnerSiteKey | null>(null);
  const [landed, setLanded] = useState(false);
  const [planShown, setPlanShown] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const lateRef = useRef<SVGGElement>(null);
  const remindRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const chaser = useRef<ChaserHandle>(null);
  const refocus = useRef<"panel" | "remind" | null>(null);
  const timers = useRef<number[]>([]);
  const tapTimer = useRef(0);
  const watchers = useRef<(() => void)[]>([]);

  // Lighting a site also turns the Chaser's eyes to it on the plan for a moment (a look event, CREW-LIFE.md 8.1).
  const setHot = useCallback((k: OwnerSiteKey | null) => {
    setHotState(k);
    const at = k ? gridRef.current?.querySelector(`svg [data-site="${k}"]`) : null;
    if (at) crewBus.emit({ type: "look", at });
  }, []);
  // On touch a tap rings the site for a moment, then lets go, so nothing stays selected.
  const tapHot = useCallback(
    (k: OwnerSiteKey) => {
      window.clearTimeout(tapTimer.current);
      setHot(k);
      tapTimer.current = window.setTimeout(() => setHotState(null), TAP_RING);
    },
    [setHot],
  );

  // A site on the plan is a control too: a click opens its report in the panel (and lights it, briefly on touch).
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);
  const pick = useCallback(
    (k: OwnerSiteKey, pointerType: string) => {
      const site = sampleDay.ownerSites.find((x) => x.key === k);
      const sent = site ? site.sent !== null || stateRef.current === "sent" : false;
      if (sent) setOpen((cur) => (cur === k ? null : k));
      if (pointerType !== "mouse") tapHot(k);
    },
    [tapHot],
  );

  // The Chaser stands right beside today's slot in band 5 (CREW-LIFE.md 8.9): the slot is placed by the band from the
  // page's centre line, so the Chaser is nudged along its course, never more than a unit, to stand against it.
  useEffect(() => {
    const spot = spotRef.current;
    if (!spot) return;
    let raf = 0;
    const place = () => {
      raf = 0;
      const slot = wall.slotRect("owner");
      if (!slot || !slot.width) return;
      spot.style.translate = "0px";
      const me = spot.getBoundingClientRect();
      spot.style.translate = `${Math.round(slot.right + 1 - me.left)}px 0px`;
    };
    const later = () => {
      if (!raf) raf = requestAnimationFrame(place);
    };
    later();
    const t = window.setTimeout(later, 400);
    window.addEventListener("resize", later, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.removeEventListener("resize", later);
    };
  }, [wall]);

  // The pressed control goes away, so focus moves somewhere sensible: the panel after Remind, Remind after Reset.
  useEffect(() => {
    const to = refocus.current === "remind" ? remindRef.current : refocus.current === "panel" ? panelRef.current : null;
    refocus.current = null;
    to?.focus({ preventScroll: true });
  }, [state]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    watchers.current.forEach((off) => off());
    watchers.current = [];
  };
  useEffect(
    () => () => {
      clear();
      window.clearTimeout(tapTimer.current);
    },
    [],
  );

  const remind = useCallback(() => {
    clear();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const after = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, still ? 0 : ms));
    // With reduced motion nothing plays, so nothing needs to wait to be seen.
    const seen = (el: Element | null, ratio: number, fn: () => void) => (still ? (fn(), () => {}) : whenInView(el, ratio, fn));
    if (document.activeElement === remindRef.current) refocus.current = "panel";
    window.clearTimeout(tapTimer.current);
    setHotState(null);
    setState("reminded");
    crewBus.emit({ type: "remind" });
    chaser.current?.play("psst");

    after(LANDS_AFTER, () => {
      setState("sent");
      // The plan: Maadi's unit is lowered into its slot once the plan is in view.
      watchers.current.push(
        seen(figureRef.current, 0.55, () => {
          setLanded(true);
          after(TAG_AFTER_PLAN, () => setPlanShown(true));
        }),
      );
      // The band: the Chaser hops, then lays today's unit into the slot beside it and pats it, as soon as the Chaser
      // (and its slot) is in view.
      watchers.current.push(
        seen(spotRef.current, 0.75, () => {
          crewBus.emit({ type: "reminded" });
          chaser.current?.play("hop");
          after(LAYS_AFTER, () => {
            void wall.fill("owner").then(() => chaser.current?.play("pat"));
          });
        }),
      );
    });
  }, [wall]);

  const reset = useCallback(() => {
    clear();
    refocus.current = "remind";
    setPlanShown(false);
    setLanded(false);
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
  // The panel says "5 of 5 sites sent", so the line over it says only what changed; the live region reads it all.
  const shown = state === "sent" ? OWNER.status2Short : status;

  const details = (key: OwnerSiteKey, people: number) => {
    if (key === "tower") {
      const eq = equipmentOn(report);
      return {
        equipment: eq.length ? [...eq] : [OWNER.noMachines],
        delays: report.parts.delays.value.wind ? windLine(report) : testLine(),
        people,
      };
    }
    const r = SITE_REPORTS[key];
    return {
      equipment: r.equipment.length ? [...r.equipment] : [OWNER.noMachines],
      delays: r.delays ?? OWNER.noDelays,
      people,
    };
  };

  return (
    <div ref={gridRef} className={styles.grid} data-state={state}>
      <div className={styles.left}>
        <div className={styles.over}>
          <p className={styles.sr} aria-live="polite">
            {status}
          </p>
          <p className={styles.status} data-step={state} aria-hidden="true">
            <span key={state}>{shown}</span>
          </p>
          {/* Phones: Maadi's slot on a tiny K-02, so the landing is seen beside Remind; it steps back once the plan
              below has shown it. */}
          <span
            className={styles.tag}
            data-show={(state !== "waiting" && !planShown) || undefined}
            data-landed={state === "sent" || undefined}
            aria-hidden="true"
          >
            <span className={styles.tagSheet}>K-02</span>
            <svg viewBox="0 0 40 22" className={styles.tagUnit}>
              <path className={styles.tagSlot} d={TAG_UNIT} />
              <path className={styles.tagInk} d={TAG_UNIT} pathLength={1} />
              <path className={styles.tagFace} d={TAG_UNIT} />
            </svg>
            <span className={styles.tagName}>Maadi</span>
          </span>
          {/* Desktop: starting again is a quiet control over the panel, so the row under it holds only the link. */}
          {state === "sent" && (
            <button type="button" className={`${styles.reset} ${styles.resetTop}`} onClick={reset}>
              {OWNER.reset}
            </button>
          )}
        </div>
        <div ref={panelRef} className={styles.panel} data-nosnippet="" tabIndex={-1}>
          <div className={styles.head}>
            <p className={styles.when}>
              <span>
                {date.short} · <Clock value={hhmm(clock)} from={hhmm(sampleDay.ownerAt)} roll={state === "sent"} />
              </span>
              <span
                className={styles.jump}
                data-show={state === "sent" || undefined}
                aria-hidden={state !== "sent" || undefined}
              >
                {OWNER.timeJump}
              </span>
            </p>
            <span className={styles.sample}>{OWNER.sample}</span>
            <p className={styles.count}>
              <span key={sentCount} className={styles.swap}>
                {OWNER.sitesSent(sentCount)}
              </span>
            </p>
          </div>
          <ul className={styles.rows}>
            {ROWS.map((s) => {
              const late = s.sent === null;
              const hasSent = !late || state === "sent";
              const people = s.key === "tower" ? onSiteOf(report) : s.people;
              const line = !late
                ? OWNER.sentRow(s.sent, people)
                : state === "sent"
                  ? OWNER.sentRow(sampleDay.clinicSentAt, people)
                  : state === "reminded"
                    ? OWNER.reminded
                    : OWNER.notSent;
              const isOpen = open === s.key && hasSent;
              const d = isOpen ? details(s.key, people) : null;
              const panelId = `${uid}-${s.key}`;
              return (
                <li
                  key={s.key}
                  className={styles.row}
                  data-hot={hot === s.key || undefined}
                  data-open={isOpen || undefined}
                  data-late={(late && state !== "sent") || undefined}
                  data-landed={(late && state === "sent") || undefined}
                  data-action={(late && state === "waiting") || undefined}
                  onPointerMove={(e) => e.pointerType === "mouse" && hot !== s.key && setHot(s.key)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setHot(null)}
                >
                  <span className={styles.glyph} aria-hidden="true" />
                  {hasSent ? (
                    <button
                      type="button"
                      className={styles.opener}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      aria-label={OWNER.open(s.name)}
                      onClick={(e) => {
                        setOpen(isOpen ? null : s.key);
                        if (e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType !== "mouse")
                          tapHot(s.key);
                      }}
                      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHot(s.key)}
                      onBlur={() => setHot(null)}
                    >
                      <span className={styles.site}>{s.name}</span>
                      <span className={styles.line}>
                        <span key={line} className={styles.swap}>
                          {line}
                        </span>
                      </span>
                      <span className={styles.chev} aria-hidden="true" />
                    </button>
                  ) : (
                    <span className={styles.opener} data-static="">
                      <span className={styles.site}>{s.name}</span>
                      <span className={styles.line}>
                        <span key={line} className={styles.swap}>
                          {line}
                        </span>
                      </span>
                    </span>
                  )}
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
                  {hasSent && (
                    <div id={panelId} className={styles.report} hidden={!isOpen}>
                      {d && (
                        <dl>
                          <div>
                            <dt>{OWNER.manpower}</dt>
                            <dd>{OWNER.onSite(d.people)}</dd>
                          </div>
                          <div>
                            <dt>{OWNER.equipment}</dt>
                            <dd>
                              {d.equipment.map((m) => (
                                <span key={m}>{m}</span>
                              ))}
                            </dd>
                          </div>
                          <div>
                            <dt>{OWNER.delays}</dt>
                            <dd>{d.delays}</dd>
                          </div>
                        </dl>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className={styles.sheetCol}>
        <Sheet sheet="K-02" drawing="Key plan" date={date} zones={6} className={styles.sheet}>
          <figure ref={figureRef} className={styles.figure}>
            <KeyPlan hot={hot} onHot={setHot} onPick={pick} state={state} landed={landed} lateRef={lateRef} />
            <figcaption className={styles.note}>{OWNER.planNote}</figcaption>
          </figure>
        </Sheet>
      </div>

      {/* Standing on band 5: the link to book (once the report is in) and the Chaser beside today's slot. */}
      <div className={styles.crew}>
        <div className={styles.after} data-show={state === "sent" || undefined}>
          {state === "sent" && (
            <>
              <p className={styles.ctaLine} aria-hidden="true">
                {CTA_HEAD}
              </p>
              <div className={styles.ctaRow}>
                <a className={styles.cta} href="#book">
                  <span className={styles.ctaHead}>{CTA_HEAD} </span>
                  <span className={styles.ctaTail}>{CTA_TAIL}</span>
                  <svg className={styles.arrow} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                    <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                  </svg>
                </a>
                <button type="button" className={`${styles.reset} ${styles.resetRow}`} onClick={reset}>
                  {OWNER.reset}
                </button>
              </div>
            </>
          )}
        </div>
        <div ref={spotRef} className={styles.spot}>
          <OwnerChaser state={state} lateRef={lateRef} remindRef={remindRef} handle={chaser} />
        </div>
      </div>
    </div>
  );
}
