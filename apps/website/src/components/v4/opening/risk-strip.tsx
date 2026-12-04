// The risk strip (COPY.md 1.4): one line at body size right under the hero's band, before Who it's for on every
// screen; on a phone, the first thing after the fold. Its words grow as their facts are confirmed (copy.ts).
import { RISK } from "./copy";
import styles from "./risk-strip.module.css";

export function RiskStrip() {
  return (
    <div className={styles.strip} data-risk-strip="">
      <p className={styles.line}>{RISK}</p>
    </div>
  );
}
