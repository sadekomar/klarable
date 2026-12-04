// Your daily site reports stay with your company (PAGE.md 5.8, COPY.md 10). Desktop: a 7 / 5 grid. Left: the H2,
// the lead, the ledger as ruled rows, then who makes Klarable and the two founder cards, so the left column ends
// level with the Lachaise account book on the right (a ledger of hours kept by hand in 1846, beside the ledger of
// what happens to your reports). Phones: H2, lead, the ledger open (three one-sentence promises are the section's
// argument, so they are never folded), Lachaise as a 2.2:1 band on its first entry (No 1, the ornament, 45 hours), then the founders as one row of
// two compact cards. Founder cards are type only until real photos exist: the name in one colour and the role,
// never a drawing or the crew. No crew, no wall.
import Image from "next/image";
import Link from "next/link";
import { ART, Plate, Section, text } from "../foundation";
import { PREVIEW, VALUES, YOUR_DATA as C, ships } from "./facts";
import styles from "./your-data.module.css";

export function YourData() {
  const ledger: { term: string; text: string | null }[] = C.ledger.filter((r) => ships(r.needs)).map((r) => ({ term: r.term, text: r.text }));
  if (VALUES.storage || PREVIEW) ledger.push({ term: C.storageTerm, text: VALUES.storage });
  if (VALUES.readAfterLeaving || PREVIEW) ledger.push({ term: C.leaveTerm, text: VALUES.readAfterLeaving });
  const art = ART.lachaise;
  const big = art.files[0];

  return (
    <Section id="your-data" labelledBy="data-h">
      <div className={styles.grid}>
        <div className={styles.words}>
          <h2 id="data-h" className={text.h2}>
            {C.h2}
          </h2>
          {ships(C.lead.needs) && <p className={`${text.lead} ${styles.lead}`}>{C.lead.text}</p>}
          <dl className={styles.ledger}>
            {ledger.map((r) => (
              <div key={r.term} className={styles.row}>
                <dt className={styles.term}>{r.term}</dt>
                <dd className={styles.desc}>{r.text ?? <span className={styles.slot} />}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Plate
          className={styles.book}
          src={big.src}
          width={big.width}
          height={big.height}
          sizes="(max-width: 767px) calc(100vw - 32px), 440px"
          ratio={3 / 4}
          phoneRatio={2.2}
          focus="50% 0%"
          frame="hairline"
          credit={art.credit}
        />

        <div className={styles.founders}>
          <h3 className={styles.h3}>{C.founders.h3}</h3>
          <p className={`${text.body} ${styles.foundersLead}`}>
            {C.founders.lead} {C.founders.line}
          </p>
          <ul className={styles.cards}>
            {C.founders.people.map((p) => {
              const photo = VALUES.founderPhotos[p.key];
              return (
                <li key={p.key}>
                  <Link href={p.href} className={styles.card}>
                    {photo ? (
                      <span className={styles.photo}>
                        <Image src={photo} alt="" width={480} height={600} sizes="(max-width: 767px) 45vw, 240px" />
                      </span>
                    ) : null}
                    <span className={styles.name}>
                      {p.first} {p.last}
                    </span>
                    <span className={styles.role}>{p.role}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
