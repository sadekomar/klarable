// Close (PAGE.md 5.10, COPY.md 12). Centred H2, the founders' note on a flat hairline card signed off by both (no
// roles: the founder cards in "Your data" already say what each does; the scanned signatures join once they exist),
// the button, then three quiet text links on one line with middots (stacked on phones). Under it the finished wall (7 courses, full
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
  const sigs = C.signers.map((s) => VALUES.signatures[s.key as keyof typeof VALUES.signatures]).filter(Boolean) as string[];
  return (
    <Section id="book" labelledBy="book-h" end="band" className={styles.section}>
      <div className={styles.head}>
        <h2 id="book-h" className={`${text.h2} ${styles.h2}`}>
          {C.h2}
        </h2>

        {/* The founders' note on a flat hairline card, signed off by both. The scanned signatures go above the
            sign-off once they exist (VALUES.signatures); until then the sign-off is one plain line. */}
        <figure className={styles.letter}>
          <blockquote className={styles.note}>
            <p>{C.note}</p>
          </blockquote>
          <figcaption className={styles.signoff}>
            {sigs.length > 0 && (
              <span className={styles.sigs}>
                {sigs.map((src) => (
                  <Image key={src} className={styles.sig} src={src} alt="" width={240} height={80} />
                ))}
              </span>
            )}
            <span>{C.signers.map((s) => s.name).join(" and ")}</span>
          </figcaption>
        </figure>

        <div className={styles.actions} data-close-actions="">
          <ContactButton topic="Klarable Field" />
        </div>
        <ul className={styles.links}>
          <li>
            <a className={styles.link} href={C.links.sample.href} data-door="sample">
              {C.links.sample.label}
            </a>
          </li>
          <li>
            <a className={styles.link} href={`mailto:${EMAIL}?subject=${encodeURIComponent(C.links.oldReport.subject)}`}>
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
