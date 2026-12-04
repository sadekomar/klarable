// <CrewStage>: a row of members standing on a band (PAGE.md 3, CREW-LIFE.md 11). STUB: it reserves its box in
// server HTML and draws each member's static body; the engine (gaze, breathing, blinks, the invitation, pet, poke,
// neighbours, sleep, the Send celebration, Remind) is the crew package's to build behind this same signature. The
// crew is decoration: aria-hidden, no tab stop, pointer only.
import type { CSSProperties } from "react";
import { CrewBody } from "./body";
import type { CrewStageProps } from "./types";
import styles from "./crew.module.css";

export function CrewStage({ id, members, height, phoneHeight, band, anchor, start = "awake", phoneMembers, className = "" }: CrewStageProps) {
  const onPhone = new Set(phoneMembers ?? members);
  const style = {
    "--crew-h": `${height}px`,
    "--crew-h-phone": `${phoneHeight}px`,
    ...(typeof anchor === "object" ? { "--crew-x": `${anchor.x}px` } : {}),
  } as CSSProperties;
  return (
    <div
      className={`${styles.stage} ${className}`}
      data-crew-stage={id}
      data-band={band}
      data-anchor={typeof anchor === "object" ? "x" : anchor}
      data-start={start}
      aria-hidden="true"
      style={style}
    >
      {members.map((m) => (
        <span key={m} className={styles.member} data-kind={m} data-phone={onPhone.has(m) || undefined}>
          <CrewBody kind={m} height={height} pose={start === "asleep" ? "asleep" : "rest"} />
        </span>
      ))}
    </div>
  );
}
