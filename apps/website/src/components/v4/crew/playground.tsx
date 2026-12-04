"use client";

// The crew playground (/v4/crew-playground, noindex): all four on a wall, with every behaviour to try by hand and
// every page event on a button, plus the close's sleeping four. For Omar and the teams; never linked from home.
import { useRef, type ReactNode } from "react";
import { Section, WallBand, reportStore, text, useWall } from "../foundation";
import { crewBus } from "./bus";
import type { StageHandle } from "./engine";
import { CrewStage } from "./stage";
import styles from "./playground.module.css";

const handle = (id: string) => (document.querySelector(`[data-crew-stage="${id}"]`) as (HTMLElement & { crew?: StageHandle }) | null)?.crew;

function Button({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className={styles.button} onClick={onClick}>
      {children}
    </button>
  );
}

const TRY: [string, string][] = [
  ["Poke", "Click or tap a block. Again, and again. The fourth time, it huffs."],
  ["Pet", "Stroke the top of a block side to side, or press and hold it. On a phone, hold, then rub."],
  ["Tickle", "Wiggle the pointer fast over a block. The coral one gets you back."],
  ["Pick up", "Drag a block up and drop it, or throw it. Stack them. They walk home after a while."],
  ["Sleep", "Leave them alone. Still at 5 s, drowsy at 12 s, asleep at 30 s. Come close to wake one."],
  ["Flick", "Scroll fast past them."],
];

export function CrewPlayground() {
  const wall = useWall();
  const work = useRef<HTMLDivElement>(null);
  const emit = crewBus.emit;
  const debug = () => handle("play")?.debug;

  return (
    <>
      <Section id="crew" labelledBy="crew-h" end="band">
        <div className={styles.head}>
          <h1 id="crew-h" className={text.h1}>
            The crew.
          </h1>
          <p className={text.lead}>Four blocks who care about one thing: today&apos;s report going into the wall. Everything here runs the same engine as home.</p>
        </div>
        <dl className={styles.try}>
          {TRY.map(([t, d]) => (
            <div key={t}>
              <dt className={text.data}>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
        <div ref={work} className={styles.panel}>
          <div className={styles.group}>
            <span className={text.data}>Page events</span>
            <Button onClick={() => emit({ type: "part-added", part: "manpower", rows: 3 })}>Add manpower</Button>
            <Button onClick={() => emit({ type: "part-added", part: "equipment" })}>Add equipment</Button>
            <Button
              onClick={() => {
                const d = reportStore.get().parts.delays.value;
                reportStore.setPart("delays", { ...d, wind: true });
                emit({ type: "part-added", part: "delays" });
              }}
            >
              Add a delay
            </Button>
            <Button
              onClick={() => {
                const d = reportStore.get().parts.delays.value;
                reportStore.setPart("delays", { ...d, wind: false });
                emit({ type: "part-added", part: "delays" });
              }}
            >
              Clear the delay
            </Button>
            <Button onClick={() => emit({ type: "part-added", part: "photos" })}>Add photos</Button>
            <Button onClick={() => emit({ type: "sent" })}>Send</Button>
            <Button onClick={() => emit({ type: "remind" })}>Remind</Button>
            <Button onClick={() => emit({ type: "reminded" })}>Reminded</Button>
            <Button onClick={() => work.current && emit({ type: "look", at: work.current })}>Look here</Button>
          </div>
          <div className={styles.group}>
            <span className={text.data}>Moments</span>
            <Button onClick={() => debug()?.invite()}>Invite</Button>
            <Button onClick={() => debug()?.pet("counter")}>Pet</Button>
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
        </div>
        <CrewStage
          id="play"
          members={["planner", "counter", "chaser", "closer"]}
          height={64}
          phoneHeight={40}
          band="report"
          anchor="left"
          lookAt={work}
          events={["part-added", "sent", "remind", "reminded"]}
          play="full"
          className={styles.stage}
        />
        <WallBand id="report" />
      </Section>
      <Section id="close" labelledBy="close-h" end="band">
        <h2 id="close-h" className={text.h2}>
          Asleep on the finished wall.
        </h2>
        <p className={`${text.lead} ${styles.gap}`}>As at the close: they start asleep and wake when you come within 160 px or tap one.</p>
        <CrewStage id="close" members={["planner", "counter", "chaser", "closer"]} height={56} phoneHeight={40} band="close" anchor="right" start="asleep" className={styles.stage} />
        <WallBand id="close" />
      </Section>
    </>
  );
}
