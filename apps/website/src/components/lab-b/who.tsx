import { TradeArt } from "./trade-art";

const TRADES = [
  { name: "General contracting", line: "Blockwork, pours, cranes." },
  { name: "MEP", line: "Pipework and ductwork done, pressure tests." },
  { name: "Aluminium and facades", line: "Panels installed by elevation and floor, brackets, sealant, access." },
  { name: "Finishing", line: "Plaster, tiles." },
  { name: "Steel structures", line: "Erection, bolting." },
];

export function Who({ drawn = false }: { drawn?: boolean }) {
  return (
    <section className="sec" id="who-its-for" aria-labelledby="lb-who">
      <div className="wrap">
        <h2 id="lb-who" className="h2">
          Made for contractors with more than one site.
        </h2>
        <p className="lead">
          Klarable Field is for contractors and subcontractors in Egypt with work on two or more sites, and for the technical office that keeps their
          records.
        </p>
        {/* Round 3: the bento, two wide tiles over three, in the rounded grey of the Try-it container. */}
        <ul className="lb-who-grid" aria-label="Trades" data-drawn={drawn}>
          {TRADES.map((t) => (
            <li key={t.name}>
              {drawn ? <TradeArt name={t.name} /> : null}
              <b>{t.name}</b>
              <span>{t.line}</span>
            </li>
          ))}
        </ul>
        <div className="lb-who-foot">
          <p className="body">One site, and you are there every day? A notebook may be enough.</p>
          <p className="body">
            Klarable Field is for contractors in Egypt today. We are not selling in Saudi Arabia or the UAE yet.{" "}
            <a className="tl" href="mailto:contact@klarable.com?subject=Klarable%20Field%20outside%20Egypt">
              Tell us
            </a>{" "}
            your city and we will write when we do.
          </p>
        </div>
      </div>
    </section>
  );
}
