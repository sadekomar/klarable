// What it costs, and how it starts (PAGE.md 5.7, COPY.md 9). The page's one dark section. It ships only with a
// number (B3): until `VALUES.pricePerSite` is set and the foundation's PRICING_SHIPS is on, it renders nothing
// (the header and footer drop their Pricing links the same way). In development, `V4_PREVIEW=closing` draws it
// with the number as an empty slot, to judge the layout. No crew, no band, no art: two short walls show the rule,
// Tower B laid with this month's reports (billed) and Villa 4 empty (free).
import { ContactButton } from "@/components/site/contact-button";
import { EMAIL, PRICING_SHIPS, Section, months, sampleDate, text, wallGeometry } from "../foundation";
import { PREVIEW, PRICING as C, VALUES, ships } from "./facts";
import { Fold, Folds } from "./fold";
import styles from "./pricing.module.css";

const egp = (n: number) => n.toLocaleString("en-US");

function Amount({ n }: { n: number | null }) {
  return n === null ? <span className={styles.slot} /> : <>{egp(n)}</>;
}

export function Pricing() {
  const price = VALUES.pricePerSite;
  if (!(PRICING_SHIPS && price !== null) && !PREVIEW) return null;

  const facts = C.facts.filter((f) => ships(f.needs) || PREVIEW);
  const steps = C.steps.filter((s) => ships("needs" in s ? s.needs : []) || PREVIEW);

  return (
    <Section id="pricing" labelledBy="pricing-h" tone="dark" className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.words}>
          <h2 id="pricing-h" className={`${text.h2} ${styles.h2}`}>
            {C.h2}
          </h2>
          <p className={`${text.lead} ${styles.lead}`}>
            {C.lead.before} <Amount n={price} /> {C.lead.after}
          </p>

          <div className={styles.figure}>
            <p className={styles.big}>
              <span className={styles.cur}>EGP</span> <Amount n={price} />
            </p>
            <p className={styles.under}>{C.under}</p>
            <p className={styles.example}>
              {C.example.before} <Amount n={price === null ? null : price * 5} /> {C.example.after}
            </p>
          </div>
          <p className={`${text.body} ${styles.founders}`}>{C.founders}</p>
        </div>

        <div className={styles.walls}>
          {C.walls.map((w) => (
            <SiteWall key={w.site} {...w} />
          ))}
        </div>
      </div>

      {facts.length > 0 && (
        <Folds className={styles.facts}>
          {facts.map((f) => (
            <Fold key={f.term} className={styles.fact} summaryClassName={styles.term} summary={f.term}>
              <p className={styles.desc}>{f.text}</p>
            </Fold>
          ))}
        </Folds>
      )}

      <div className={styles.starts}>
        <h3 className={styles.h3}>{C.startsH3}</h3>
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.text}>
              <span className={styles.n} aria-hidden="true">
                {i + 1}
              </span>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.cta}>
        <ContactButton topic="Klarable Field" />
        <p className={styles.door}>
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Klarable Field: one old report")}`}>{C.doors.oldReport}</a>
        </p>
        {(ships(C.doors.oldReportUnder.needs) || PREVIEW) && <p className={styles.doorUnder}>{C.doors.oldReportUnder.text}</p>}
      </div>
    </Section>
  );
}

/** A short wall for one sample site: one slot per working day this month (two courses), the reports sent so far
 *  laid in it with today's last, the days still to come left as outlines. Villa 4, paused, has only outlines. */
function SiteWall({ site, tags, line, laid }: { site: string; tags: string; line: string; laid: boolean }) {
  const date = sampleDate();
  const sent = months(date.t).at(-1)?.days.length ?? 0;
  const g = wallGeometry.GEOMETRY.phone;
  const slots = workingDaysIn(date.year, date.month);
  const perCourse = Math.ceil(slots / 2);
  const W = perCourse * g.step + g.step / 2 - g.j;
  const H = 2 * g.course - g.j;
  const units = Array.from({ length: slots }, (_, i) => {
    const row = Math.floor(i / perCourse); // bottom course first
    const col = i % perCourse;
    return { x: (row % 2 ? g.step / 2 : 0) + col * g.step, y: H - g.h - row * g.course, done: laid && i < sent, today: laid && i === sent - 1 };
  });
  return (
    <figure className={styles.wall}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true" focusable="false">
        {units.map((u, i) =>
          u.done ? (
            <path key={i} d={wallGeometry.unitD(u.x, u.y, g.uw, g)} className={u.today ? styles.today : styles.unit} />
          ) : (
            <rect key={i} x={u.x + 0.5} y={u.y + 0.5} width={g.uw - 1} height={g.h - 1} rx={3} className={styles.empty} />
          ),
        )}
      </svg>
      <figcaption>
        <span className={styles.site}>
          {site} · {tags}
        </span>
        <span className={styles.wallLine}>{line}</span>
      </figcaption>
    </figure>
  );
}

/** Saturday to Thursday, the sample company's working week (sample-day.ts). */
function workingDaysIn(year: number, month: number) {
  let n = 0;
  for (let d = 1; ; d++) {
    const t = Date.UTC(year, month, d);
    if (new Date(t).getUTCMonth() !== month) return n;
    if (new Date(t).getUTCDay() !== 5) n++;
  }
}
