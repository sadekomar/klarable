"use client";

// The crew playground (/v4/crew-playground, noindex): all four on a wall, with every behaviour to try by hand and
// every page event on a button, plus the close's sleeping four. For Omar and the teams; never linked from home.
//
// The crew comes first: the stage and its wall sit under the heading, and on a phone they stay pinned while the
// buttons scroll under them, so every press plays in view. "Phone view" opens the page at 390 x 844 beside the
// desktop one; "Reduced motion" reloads it with ?reduced, which the engine reads like the system setting.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Section, WallBand, reportStore, text, useWall } from "../foundation";
import { crewBus } from "./bus";
import type { StageHandle } from "./engine";
import { CrewStage } from "./stage";
import type { CrewKind } from "./types";
import styles from "./playground.module.css";

const handle = (id: string) => (document.querySelector(`[data-crew-stage="${id}"]`) as (HTMLElement & { crew?: StageHandle }) | null)?.crew;

/** A button; with `who`, that member looks over at the work while you hover it, before you press. */
function Button({ onClick, children, pressed, who }: { onClick: () => void; children: ReactNode; pressed?: boolean; who?: CrewKind }) {
  return (
    <button type="button" className={styles.button} onClick={onClick} aria-pressed={pressed} onPointerEnter={who ? () => handle("play")?.debug.notice(who) : undefined}>
      {children}
    </button>
  );
}

const TRY: [string, string][] = [
  ["Poke", "Click or tap a block. Again, and again. The fourth time, it huffs."],
  ["Pet", "Stroke the top of a block side to side, or press and hold it. On a phone, hold, then rub. Keep going and it melts."],
  ["Tickle", "Wiggle the pointer fast over a block. The coral one winds up and gets you back."],
  ["Pick up", "Drag a block up and drop it, or throw it. On a phone, hold it, then lift. Stack them. They trot home after a while, hopping over the others."],
  ["Sleep", "Leave them alone. Still at 5 s, drowsy at 12 s, asleep at 30 s. Come close to wake one."],
  ["Flick", "Scroll fast past them."],
];

/** Today's slot on this page's wall: right beside the Closer on both widths, so the Send reads as one action. */
const SLOT = { desktop: 410, phone: 150 };
/** px of air over the stage; playground.module.css pads the pin by the same. */
const AIR = { desktop: 124, phone: 112 };

export function CrewPlayground() {
  const wall = useWall();
  const work = useRef<HTMLDivElement>(null);
  const emit = crewBus.emit;
  const debug = () => handle("play")?.debug;
  const [phone, setPhone] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [framed, setFramed] = useState(false);
  // the air the crew hops in, the same as the pin's padding above the stage (CSS): less on a phone
  const [air, setAir] = useState(AIR.desktop);
  useEffect(() => {
    // read once on the client: the switch lives in the URL so a reload keeps it
    const q = new URLSearchParams(location.search);
    const id = requestAnimationFrame(() => {
      setReduced(q.has("reduced"));
      setFramed(q.has("frame"));
      setAir(matchMedia("(max-width: 767.98px)").matches ? AIR.phone : AIR.desktop);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const toggleReduced = () => {
    const u = new URL(location.href);
    if (u.searchParams.has("reduced")) u.searchParams.delete("reduced");
    else u.searchParams.set("reduced", "");
    location.assign(u.toString().replace(/reduced=(&|$)/, "reduced$1"));
  };

  return (
    <>
      <Section id="crew" labelledBy="crew-h" end="band">
        <div className={styles.head}>
          <h1 id="crew-h" className={text.h1}>
            The crew.
          </h1>
          <p className={text.lead}>Four blocks who care about one thing: today&apos;s report going into the wall. Everything here runs the same engine as home.</p>
        </div>
        <div className={styles.pin}>
          <CrewStage
            id="play"
            members={["planner", "counter", "chaser", "closer"]}
            phoneMembers={["counter", "chaser", "closer"]}
            height={104}
            phoneHeight={52}
            band="report"
            anchor="left"
            lookAt={work}
            events={["part-added", "sent", "remind", "reminded"]}
            play="full"
            air={air}
            className={styles.stage}
          />
          <WallBand id="report" slot={SLOT} />
        </div>
        <div ref={work} className={styles.panel} data-crew-quiet="">
          <div className={styles.group}>
            <span className={styles.label}>Page events</span>
            <Button onClick={() => emit({ type: "part-added", part: "manpower", rows: 3 })} who="counter">Add manpower</Button>
            <Button onClick={() => emit({ type: "part-added", part: "equipment" })} who="counter">Add equipment</Button>
            <Button
              who="chaser"
              onClick={() => {
                const d = reportStore.get().parts.delays.value;
                reportStore.setPart("delays", { ...d, wind: true });
                emit({ type: "part-added", part: "delays" });
              }}
            >
              Add a delay
            </Button>
            <Button
              who="chaser"
              onClick={() => {
                const d = reportStore.get().parts.delays.value;
                reportStore.setPart("delays", { ...d, wind: false });
                emit({ type: "part-added", part: "delays" });
              }}
            >
              Clear the delay
            </Button>
            <Button onClick={() => emit({ type: "part-added", part: "photos" })} who="closer">Add photos</Button>
            <Button onClick={() => emit({ type: "sent" })} who="closer">Send</Button>
            <Button onClick={() => emit({ type: "remind" })} who="chaser">Remind</Button>
            <Button onClick={() => emit({ type: "reminded" })} who="chaser">Reminded</Button>
            <Button onClick={() => work.current && emit({ type: "look", at: work.current })}>Look here</Button>
          </div>
          <div className={styles.group}>
            <span className={styles.label}>Moments</span>
            <Button onClick={() => debug()?.invite()}>Invite</Button>
            <Button onClick={() => debug()?.pet("counter")}>Pet</Button>
            <Button onClick={() => debug()?.pet("counter", 4200)}>Long pet</Button>
            <Button onClick={() => debug()?.tickle("chaser")}>Tickle</Button>
            <Button onClick={() => debug()?.startle()}>Startle</Button>
            <Button onClick={() => debug()?.sleep()}>Sleep now</Button>
            <Button onClick={() => debug()?.wake()}>Wake</Button>
            <Button
              onClick={() => {
                wall.empty("report");
                debug()?.reset();
              }}
            >
              Start again
            </Button>
          </div>
          {!framed && (
            <div className={styles.group}>
              <span className={styles.label}>View</span>
              <Button onClick={() => setPhone((p) => !p)} pressed={phone}>
                Phone view
              </Button>
              <Button onClick={toggleReduced} pressed={reduced}>
                Reduced motion
              </Button>
            </div>
          )}
        </div>
        <dl className={styles.try}>
          {TRY.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="close" labelledBy="close-h" end="band">
        <h2 id="close-h" className={text.h2}>
          Asleep on the finished wall.
        </h2>
        <p className={`${text.lead} ${styles.gap}`}>As at the close: they start asleep. Come close and the nearest opens one eye; stay, or tap one, and it wakes.</p>
        <CrewStage id="close" members={["planner", "counter", "chaser", "closer"]} height={56} phoneHeight={40} band="close" anchor="today" start="asleep" className={styles.close} />
        <WallBand id="close" className={styles.closeBand} />
      </Section>
      {phone && (
        <div className={styles.frame}>
          <iframe title="The crew playground at 390 by 844" src={`/v4/crew-playground?frame${reduced ? "&reduced" : ""}`} width={390} height={844} />
          <button type="button" className={styles.button} onClick={() => setPhone(false)}>
            Close phone view
          </button>
        </div>
      )}
    </>
  );
}
