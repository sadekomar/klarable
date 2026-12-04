// How a day on site becomes one report by evening (PAGE.md 5.4, COPY.md 6). The evening package.
// Server component: the Breitner band, the words, sheet K-01 (the seven steps, the transmittal slip and the PDF
// stack you click through), the doubt lines and band 4. The only client islands are the stack and the pencil note.
//
// The steps are one <ol> of <details> in the HTML, so crawlers and AI read every word at every width. On desktop
// the step text always shows (the summary is hidden); on phones each step is a row with its ruler tick name as the
// summary (PAGE.md 7.4).
import Image from "next/image";
import { ART, Section, Sheet, Stamp, WallBand, sampleDate, text } from "../foundation";
import { DOUBTS, ENGINEER_LINE, FOUNDERS, H2, LEAD, READERS, STEPS } from "./copy";
import { Note } from "./note";
import { Stack } from "./stack";
import { StepsOpen } from "./steps-open";
import styles from "./evening.module.css";

const breitner = ART.breitner;
const [big] = breitner.files;

export function HowItWorks() {
  // One date for server HTML and hydration: the stack's pages and the sheet's title block agree with the hero's PDF.
  const date = sampleDate();
  return (
    <Section id="how-it-works" labelledBy="how-h" end="band" className={styles.section}>
      <figure className={styles.breitner}>
        <div className={styles.breitnerFrame}>
          <div className={styles.breitnerCrop}>
            <Image
              src={big!.src}
              alt=""
              width={big!.width}
              height={big!.height}
              sizes="(max-width: 767.98px) calc(100vw - 32px), 1176px"
              quality={75}
              loading="lazy"
            />
          </div>
        </div>
        <figcaption>
          <Stamp>{breitner.credit}</Stamp>
        </figcaption>
      </figure>

      <div className={styles.intro}>
        <h2 id="how-h" className={text.h2}>
          {H2}
        </h2>
        <p className={text.lead}>{LEAD}</p>
        <p className={`${text.body} ${styles.founders}`}>{FOUNDERS}</p>
      </div>

      <Sheet sheet="K-01" drawing="Issued for information" date={date} className={styles.k01}>
        <div className={styles.k01Grid}>
          <div className={styles.k01Text}>
            <ol className={styles.steps}>
              {STEPS.map((s) => (
                <li key={s.tick} className={styles.step} data-note={s.note}>
                  <details className={styles.stepDetails} name="how-step">
                    <summary className={styles.stepSummary}>
                      <span className={styles.time}>{s.time}</span>
                      <span>{s.tick}</span>
                    </summary>
                    <p className={styles.stepBody}>
                      <span className={styles.time}>{s.time}</span>
                      <span className={styles.stepText}>{s.text}</span>
                    </p>
                  </details>
                  {s.note && <Note />}
                </li>
              ))}
            </ol>
            <StepsOpen />
            {ENGINEER_LINE && <p className={`${text.body} ${styles.engineer}`}>{ENGINEER_LINE}</p>}

            <figure className={styles.slip} aria-label="Who reads the report">
              <figcaption aria-hidden="true">Transmittal</figcaption>
              <ol>
                {READERS.map((r) => (
                  <li key={r.who} data-gate={r.gate}>
                    <b>{r.who}</b>
                    <span>{r.what}</span>
                  </li>
                ))}
              </ol>
            </figure>
          </div>

          <Stack date={date} />
        </div>
      </Sheet>

      <ul className={styles.doubts}>
        {DOUBTS.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <WallBand id="evening" />
    </Section>
  );
}
