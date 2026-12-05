// Section 5, "Which sites have sent" (PAGE.md 5.5, COPY.md 7). The words are server HTML; the panel, the key plan,
// Remind and the Chaser are one client island (owner-live.tsx). The section ends on band 5, whose last slot waits
// for the unit the Chaser lays after Remind.
import { Section, WallBand, sampleDate, text } from "../foundation";
import { OWNER } from "./copy";
import { OwnerLive } from "./owner-live";
import styles from "./owner.module.css";

/** Where today's slot sits in band 5 (px from the centre line): on a desktop under the gap between the panel and the
 *  sheet, on a phone just left of the centre. The Chaser stands right beside it (owner-live.tsx). */
const OWNER_SLOT = { desktop: -20, phone: -72 };

export function Owner() {
  // Computed once on the server and handed down, so the island never re-derives a different day on hydration.
  const date = sampleDate();
  return (
    <Section id="owner" labelledBy="owner-h" end="band">
      <h2 id="owner-h" className={`${text.h2} ${styles.h2}`}>
        {OWNER.h2}
      </h2>
      <div className={styles.intro}>
        <p className={text.lead}>{OWNER.lead}</p>
        <p className={`${text.body} ${styles.body}`}>{OWNER.body}</p>
      </div>
      <OwnerLive date={date} />
      <WallBand id="owner" slot={OWNER_SLOT} className={styles.band} />
    </Section>
  );
}
