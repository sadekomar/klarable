"use client";

// The owner's evening (PAGE.md 5.5, COPY.md 7): the panel of five sites at 18:30 beside sheet K-02, linked both ways
// (hover a row and its site is ringed on the plan, and the other way round). Open a site and its report unfolds in
// the row. Remind is the one control: it sends the reminder, the clock jumps 22 minutes, Maadi's report lands at
// 18:52 (the row's unit turns light blue at once), a light blue unit is lowered into Maadi's slot on the plan, and
// the Chaser hops, lays today's unit into the band's empty slot and pats it (CREW-LIFE.md 8.9, 8.11). The section is
// set so the panel, the plan and the Chaser fit one 900 px screen, so on a desktop all of it plays at once. On a
// phone, where the plan and the Chaser sit below the panel, a small K-02 tag beside the status line shows Maadi land
// in the same screen as Remind, and the plan and the Chaser each play their part once they scroll in. The plan's
// unit is light blue only while it is the one just arrived, then it cures to the same stone as the others. Tower B's
// row reads the shared report, so an edit made in Try it is what the owner sees.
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
/** The plan's unit stays light blue at least this long once it has landed in view. */
const PLAN_BLUE_MIN = 1800;
/** A tap lights a row's site on the plan for this long. */
const TAP_RING = 1600;

// "See it with your own sites:" | "book a 30-minute " | "demo"
const CTA_COLON = OWNER.cta.indexOf(":") + 1;
const CTA_HEAD = OWNER.cta.slice(0, CTA_COLON);
const CTA_TAIL = OWNER.cta.slice(CTA_COLON + 1);
const CTA_TAIL_HEAD = CTA_TAIL.slice(0, CTA_TAIL.lastIndexOf(" ") + 1);
const CTA_LAST = CTA_TAIL.slice(CTA_TAIL.lastIndexOf(" ") + 1);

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
  const [cured, setCured] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const lateRef = useRef<SVGGElement>(null);
  const remindRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const crewRef = useRef<HTMLDivElement>(null);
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
      let blueSince = 0;
      let bandDone = false;
      const cure = () => {
        if (!bandDone || !blueSince) return;
        after(Math.max(0, PLAN_BLUE_MIN - (performance.now() - blueSince)), () => setCured(true));
      };
      watchers.current.push(
        seen(figureRef.current, 0.55, () => {
          setLanded(true);
          blueSince = performance.now();
          cure();
        }),
      );
      // The band: the Chaser hops, then lays today's unit beside it and pats it, as soon as the Chaser (and the slot
      // on its course, beside it) is in view: at once on a desktop, once it scrolls in on a phone.
      watchers.current.push(
        seen(crewRef.current, 0.75, () => {
          crewBus.emit({ type: "reminded" });
          chaser.current?.play("hop");
          after(LAYS_AFTER, () => {
            void wall.fill("owner").then(() => {
              chaser.current?.play("pat");
              bandDone = true;
              cure();
            });
          });
        }),
      );
    });
  }, [wall]);

  const reset = useCallback(() => {
    clear();
    refocus.current = "remind";
    setCured(false);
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
          <p className={styles.status} aria-live="polite" data-step={state}>
            <span key={state}>{status}</span>
          </p>
          {/* Phones: Maadi's slot on a tiny K-02, so the landing is seen beside Remind; it steps back once the plan
              below has shown it. */}
          <span
            className={styles.tag}
            data-show={(state !== "waiting" && !cured) || undefined}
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
                  data-cured={(late && cured) || undefined}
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
        <div className={styles.after} data-show={state === "sent" || undefined}>
          {state === "sent" && (
            <>
              <a className={styles.cta} href="#book">
                {/* on a phone the line breaks after the colon, never mid-phrase */}
                <span className={styles.ctaHead}>{CTA_HEAD}</span>{" "}
                <span className={styles.ctaTail}>
                  {CTA_TAIL_HEAD}
                  {/* the last word and the arrow never part at a line end */}
                  <span className={styles.ctaEnd}>
                    {CTA_LAST}
                    <svg className={styles.arrow} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                    </svg>
                  </span>
                </span>
              </a>
              <button type="button" className={styles.reset} onClick={reset}>
                {OWNER.reset}
              </button>
            </>
          )}
        </div>
      </div>

      <div className={styles.sheetCol}>
        <Sheet sheet="K-02" drawing="Key plan" date={date} zones={6} className={styles.sheet}>
          <figure ref={figureRef} className={styles.figure}>
            <KeyPlan hot={hot} onHot={setHot} state={state} landed={landed} cured={cured} lateRef={lateRef} />
            <figcaption className={styles.note}>{OWNER.planNote}</figcaption>
          </figure>
        </Sheet>
      </div>

      <div ref={crewRef} className={styles.crew}>
        <OwnerChaser state={state} lateRef={lateRef} remindRef={remindRef} handle={chaser} />
      </div>
    </div>
  );
}
