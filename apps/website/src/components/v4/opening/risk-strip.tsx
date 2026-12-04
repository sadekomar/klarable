// The risk strip (COPY.md 1.4). Its one line now sits in the hero, under the actions, where the status line would
// be: alone under the band it read as a leftover, and beside the button it answers the question the button raises.
// Its words grow as their facts are confirmed (copy.ts).
//
// <RiskStrip> stays exported because the page (foundation-owned) places it after the hero; it renders nothing.
import { RISK } from "./copy";
import styles from "./risk-strip.module.css";

export function RiskLine({ className = "" }: { className?: string }) {
  return (
    <p className={`${styles.line} ${className}`} data-risk-strip="">
      {RISK}
    </p>
  );
}

export function RiskStrip() {
  return null;
}
