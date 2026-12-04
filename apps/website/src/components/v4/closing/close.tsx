// Close (PAGE.md 5.10, COPY.md 12). Centred H2, the founders' note as a plain centred paragraph with their names
// under it (no roles: the founder cards in "Your data" already say what each does; a signed card only once both
// scanned signatures exist), the button, then three quiet text links. Under it the finished wall (7 courses, full
// bleed) with tomorrow's empty slot, and the four crew asleep on top of it: Planner, Counter, Chaser, Closer, with
// today's unit under the Closer. No copy beside them. They wake when a pointer comes near or on a tap, look at the
// button, and can be petted (close-crew.tsx).
import Image from "next/image";
import { ContactButton } from "@/components/site/contact-button";
import { EMAIL, Section, text } from "../foundation";
import { CLOSE as C, VALUES } from "./facts";
import { CloseWall } from "./close-wall";
import { ShareLink } from "./share-link";
import styles from "./close.module.css";

export function Close() {
  return (
    <Section id="book" labelledBy="book-h" end="band" className={styles.section}>
      <div className={styles.head}>
        <h2 id="book-h" className={`${text.h2} ${styles.h2}`}>
          {C.h2}
        </h2>

        {/* The founders' note, plain: no card until both scanned signatures exist (VALUES.signatures). */}
        <p className={styles.note}>{C.note}</p>
        <p className={styles.names}>
          {C.signers.map((s) => {
            const sig = VALUES.signatures[s.key as keyof typeof VALUES.signatures];
            return (
              <span key={s.key} className={styles.signer}>
                {sig && <Image className={styles.sig} src={sig} alt="" width={240} height={80} />}
                <span className={styles.signerName}>{s.name}</span>
              </span>
            );
          })}
        </p>

        <div className={styles.actions} data-close-actions="">
          <ContactButton topic="Klarable Field" />
        </div>
        <ul className={styles.links}>
          <li>
            <a className={text.link} href={C.links.sample.href}>
              {C.links.sample.label}
            </a>
          </li>
          <li>
            <a className={text.link} href={`mailto:${EMAIL}?subject=${encodeURIComponent(C.links.oldReport.subject)}`}>
              {C.links.oldReport.label}
            </a>
          </li>
          <li>
            <ShareLink label={C.links.share.label} copied={C.toast.copied} />
          </li>
        </ul>
      </div>

      <CloseWall />
    </Section>
  );
}
