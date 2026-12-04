// The day's course (INTERACTIVE.md 4.1): four units beside the phone, one per part of the report, laid as the
// visitor adds each part; at Send they set into one light blue block. Pure render from courseView(); the island
// (try-it.tsx) moves it with WAAPI on transform and opacity only. aria-hidden: the phone's controls carry
// everything, so the units are pointer shortcuts (tap a unit or an empty slot and the phone opens that tab).
import type { CSSProperties, Ref } from "react";
import type { PartKey } from "../foundation";
import { PART_NAME } from "./copy";
import type { CourseView } from "./course-view";
import styles from "./course.module.css";

export type DayCourseProps = {
  view: CourseView;
  sentAt: string;
  onUnit?: (part: PartKey) => void;
  unitRef?: (part: PartKey) => Ref<HTMLButtonElement>;
  setRef?: Ref<HTMLSpanElement>;
  courseRef?: Ref<HTMLDivElement>;
  /** slots a crew member stands in front of */
  covered?: ReadonlySet<PartKey>;
};

export function DayCourse({ view, sentAt, onUnit, unitRef, setRef, courseRef, covered }: DayCourseProps) {
  return (
    <div className={styles.course} ref={courseRef} aria-hidden="true" data-set={view.set || undefined}>
      {view.units.map((u, i) => (
        <button
          key={u.part}
          type="button"
          tabIndex={-1}
          ref={unitRef?.(u.part)}
          className={styles.unit}
          data-part={u.part}
          data-laid={u.laid || undefined}
          data-delay={(u.laid && u.delayEdge) || undefined}
          data-covered={covered?.has(u.part) || undefined}
          style={{ "--i": i } as CSSProperties}
          onClick={() => onUnit?.(u.part)}
        >
          <span className={styles.slot}>{PART_NAME[u.part]}</span>
          <span className={styles.face} data-face="">
            {PART_NAME[u.part]}
          </span>
        </button>
      ))}
      <span className={styles.set} ref={setRef}>
        <span className={styles.face}>{sentAt}</span>
      </span>
    </div>
  );
}
