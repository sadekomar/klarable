// Questions (PAGE.md 5.9, COPY.md 11). Plain text at the 680 px measure with hairlines. Only answers a founder
// stands by ship (facts.ts): each an H3 with its id, all open on desktop; on phones each is a <details> with the
// question as its summary, the first one open. The "not yet" lines sit together in one honest list at the end; while
// the only one is "connecting to other software", it is one more question in the same voice instead of a one-line list.
// FAQPage data for machines and assistants carries exactly the answers on the page. No crew, wall or art.
import { EMAIL, Section, text } from "../foundation";
import { PREVIEW, QUESTIONS, QUESTIONS_COPY as C } from "./facts";
import { Fold, Folds } from "./fold";
import styles from "./questions.module.css";

export function Questions() {
  const shown = QUESTIONS.filter((q) => q.a && (q.status === "yes" || (PREVIEW && q.status === "open")));
  const notYetLines = QUESTIONS.filter((q) => q.notYet && q.status === "not-yet").map((q) => q.notYet!);
  const notYet = [...notYetLines, C.notYetAlways];
  const rows: { id: string; q: string; a: string; preview?: boolean }[] = shown.map((q) => ({
    id: q.id,
    q: q.q,
    a: q.a!,
    preview: PREVIEW && q.status === "open",
  }));
  if (notYetLines.length === 0) rows.push(C.notYetAlone);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: rows.map((q) => ({
      "@type": "Question",
      name: q.q,
      acceptedAnswer: { "@type": "Answer", text: q.a },
    })),
  };

  return (
    <Section id="questions" labelledBy="questions-h">
      <div className={styles.wrap}>
        <h2 id="questions-h" className={text.h2}>
          {C.h2}
        </h2>
        <p className={`${text.lead} ${styles.lead}`}>{C.lead}</p>

        <Folds className={styles.list}>
          {rows.map((q, i) => (
            <Fold
              key={q.id}
              id={q.id}
              open={i === 0}
              className={styles.row}
              summaryClassName={styles.q}
              summary={<h3 className={styles.h3}>{q.q}</h3>}
            >
              <p className={`${text.body} ${styles.a}`} data-preview={q.preview || undefined}>
                {q.a}
              </p>
            </Fold>
          ))}
        </Folds>

        {notYetLines.length > 0 && (
          <div className={styles.notYet} id="not-yet">
            <h3 className={styles.h3}>{C.notYetH3}</h3>
            <ul>
              {notYet.map((l) => (
                <li key={l} className={text.body}>
                  {l}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* The close, one screen on, carries the only button; here, just the door for people who would rather write. */}
        <div className={styles.cta}>
          <p className={styles.rather}>
            {C.rather.before}{" "}
            <a className={text.link} href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            {C.rather.after}
          </p>
        </div>
      </div>
      {/* JSON.stringify output only holds the page's own strings; "<" is escaped so no tag can close the script. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
    </Section>
  );
}
