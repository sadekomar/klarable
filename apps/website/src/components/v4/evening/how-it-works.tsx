// How a day on site becomes one report by evening (PAGE.md 5.4, COPY.md 6). The evening package.
// Server component: the Breitner band, the words, sheet K-01 (the seven steps, the transmittal slip and the PDF
// stack you click through), the doubt lines and band 4. The only client islands are the stack and the pencil note.
//
// Each step names the stack page and the rows it produced (data-page, data-mark). One step is always the shown one
// (data-active): its time is inked, a rule stands beside it and a leader runs from it to its rows on the PDF.
// Pointing at or tapping a step, a transmittal line or a ruler tick shows it; turning the stack shows the first
// step on the new page.
//
// The steps are one <ol> in the HTML, so crawlers and AI read every word at every width. On desktop every step
// shows. On phones the day is a ruler of seven ticks (07:10 to Month end) over one step at a time, with the stack
// right under it, so the tick, the words and the page they turn sit on one screen. The ticks are radio buttons:
// they work without JavaScript (CSS :has shows the chosen step) and take arrow keys natively.
import Image from "next/image";
import { ART, Section, Sheet, WallBand, sampleDate, sampleDay, text } from "../foundation";
import { DOUBTS, ENGINEER_LINE, FOUNDERS, H2, LEAD, READERS, RULER_HINT, STEPS } from "./copy";
import { Note } from "./note";
import { Stack } from "./stack";
import styles from "./evening.module.css";

const breitner = ART.breitner;
const [big] = breitner.files;
const { sentAt } = sampleDay;
/** The paper colour as a one-pixel placeholder, while the drawing loads (lazy, below the fold). */
const PAPER =
  "data:image/svg+xml;base64," +
  Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><rect width="1" height="1" fill="#e9edf2"/></svg>').toString("base64");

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
              placeholder="blur"
              blurDataURL={PAPER}
            />
          </div>
        </div>
        <figcaption className={styles.credit}>{breitner.credit}</figcaption>
      </figure>

      <div className={styles.intro}>
        <h2 id="how-h" className={text.h2}>
          {H2}
        </h2>
        <div className={styles.introText}>
          <p className={text.lead}>{LEAD}</p>
          <p className={text.lead}>{FOUNDERS}</p>
        </div>
      </div>

      <Sheet sheet="K-01" drawing="Issued for information" date={date} className={styles.k01}>
        <div className={styles.k01Grid}>
          <div className={styles.k01Text}>
            <fieldset className={styles.ruler}>
              <legend className={styles.srOnly}>The day, step by step</legend>
              {STEPS.map((s, i) => (
                <label key={s.tick} className={styles.tickLabel}>
                  <input
                    type="radio"
                    name="how-day"
                    value={i}
                    defaultChecked={i === 0}
                    className={styles.srOnly}
                    aria-label={`${s.time}, ${s.tick}`}
                  />
                  <span className={styles.tickMark} aria-hidden="true" />
                  <span aria-hidden="true">{s.short ?? s.time}</span>
                </label>
              ))}
            </fieldset>
            <p className={styles.rulerHint} aria-hidden="true">
              {RULER_HINT}
            </p>
            <ol className={styles.steps}>
              {STEPS.map((s, i) => (
                <li
                  key={s.tick}
                  className={styles.step}
                  data-note={s.note}
                  data-page={s.page}
                  data-mark={s.mark}
                  data-also={s.also}
                  data-active={i === 0 || undefined}
                >
                  <p className={styles.stepBody}>
                    <span className={styles.time}>{s.time}</span>
                    <span className={styles.stepHead}>
                      {s.time} <span aria-hidden="true">·</span> {s.tick}
                    </span>
                    <span className={styles.stepText}>
                      {s.text}
                      {s.note && <Note />}
                    </span>
                  </p>
                </li>
              ))}
            </ol>
            {ENGINEER_LINE && <p className={`${text.body} ${styles.engineer}`}>{ENGINEER_LINE}</p>}

            <figure className={styles.slip} aria-label="Who reads the report">
              <figcaption aria-hidden="true">
                <span>Transmittal</span>
                <span>
                  Daily site report, {sampleDay.siteShort}, {sentAt}
                </span>
              </figcaption>
              <div className={styles.slipHead} aria-hidden="true">
                <span>Copies to</span>
                <span>Action</span>
                <span>Sent</span>
              </div>
              <ol>
                {READERS.map((r) => (
                  <li key={r.who} data-gate={r.gate} data-later={r.later} data-step={STEPS.findIndex((s) => s.tick === r.tick)}>
                    <b>{r.who}</b>
                    <span>{r.what}</span>
                    <svg className={styles.tick} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                      <rect x="2.5" y="2.5" width="15" height="15" />
                      {/* the office gets it at month end, not at 17:42: its box waits empty until that step is shown */}
                      <path d="M5.2 10.6c1.2.9 2.1 2 2.8 3.4 1.6-3.6 3.9-6.6 7.6-9.4" pathLength={1} />
                    </svg>
                  </li>
                ))}
              </ol>
            </figure>
          </div>

          <Stack date={date} />

          <ul className={styles.doubts}>
            {DOUBTS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </Sheet>

      <WallBand id="evening" />
    </Section>
  );
}
