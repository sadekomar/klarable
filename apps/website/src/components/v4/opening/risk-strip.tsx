// The risk strip (COPY.md 1.4). Its one line now sits in the hero, under the actions, where the status line would
// be: alone under the band it read as a leftover, and beside the button it answers the question the button raises.
// It opens with one of today's units from the wall: one site, one course. Its words grow as their facts are
// confirmed (copy.ts).
//
// <RiskStrip> stays exported because the page (foundation-owned) places it after the hero; it renders nothing.
import { RISK } from "./copy";
import styles from "./risk-strip.module.css";

export function RiskLine({ className = "" }: { className?: string }) {
  return (
    <p className={`${styles.line} ${className}`} data-risk-strip="">
      <svg className={styles.unit} viewBox="0 0 16 9" width={16} height={9} aria-hidden="true" focusable="false">
        <rect x={0} y={1.4} width={16} height={7.6} rx={1.4} fill="var(--color-brand-bed)" />
        <rect x={0} y={0} width={16} height={7.6} rx={1.4} fill="var(--color-brand)" />
      </svg>
      {RISK}
    </p>
  );
}

export function RiskStrip() {
  return null;
}
