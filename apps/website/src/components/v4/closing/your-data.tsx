// Your daily site reports stay with your company (PAGE.md 5.8, COPY.md 10). Desktop: a 7 / 5 grid, the H2, lead
// and the ledger as ruled rows on the left, the Lachaise account book at 3:4 on the right: a ledger of hours kept
// by hand in 1846 beside the ledger of what happens to your reports. Below, who makes Klarable and the two founder
// cards (real photos when they exist; until then a card made of type, never a drawing or the crew). Phones: the
// ledger as <details> rows, Lachaise as a 3:1 band cropped to its top, the founders as one row of two compact
// cards. No crew, no wall.
import Image from "next/image";
import Link from "next/link";
import { ART, Plate, Section, text } from "../foundation";
import { PREVIEW, VALUES, YOUR_DATA as C, ships } from "./facts";
import { Fold, Folds } from "./fold";
import styles from "./your-data.module.css";

export function YourData() {
  const ledger = C.ledger.filter((r) => ships(r.needs));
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
          <Folds className={styles.ledger}>
            {ledger.map((r) => (
              <Fold key={r.term} className={styles.row} summaryClassName={styles.term} summary={r.term}>
                <p className={styles.desc}>{r.text}</p>
              </Fold>
            ))}
            {(VALUES.storage || PREVIEW) && (
              <Fold className={styles.row} summaryClassName={styles.term} summary={C.storageTerm}>
                <p className={styles.desc}>{VALUES.storage ?? <span className={styles.slot} />}</p>
              </Fold>
            )}
            {(VALUES.readAfterLeaving || PREVIEW) && (
              <Fold className={styles.row} summaryClassName={styles.term} summary={C.leaveTerm}>
                <p className={styles.desc}>{VALUES.readAfterLeaving ?? <span className={styles.slot} />}</p>
              </Fold>
            )}
          </Folds>
        </div>

        <Plate
          className={styles.book}
          src={big.src}
          width={big.width}
          height={big.height}
          sizes="(max-width: 767px) calc(100vw - 32px), 440px"
          ratio={3 / 4}
          phoneRatio={3}
          focus="50% 0%"
          frame="hairline"
          credit={art.credit}
        />
      </div>

      <div className={styles.founders}>
        <div className={styles.foundersWords}>
          <h3 className={styles.h3}>{C.founders.h3}</h3>
          <p className={`${text.body} ${styles.foundersLead}`}>
            {C.founders.lead} {C.founders.line}
          </p>
        </div>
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
                  <span className={styles.plate} data-photo={photo ? "" : undefined}>
                    <span className={styles.name}>
                      <span>{p.first}</span> <span>{p.last}</span>
                    </span>
                    <span className={styles.role}>{p.role}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
