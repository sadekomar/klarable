const TRADES = [
  { name: "General contracting", line: "blockwork, pours, cranes" },
  { name: "MEP", line: "pipework and ductwork done, pressure tests" },
  { name: "Aluminium and facades", line: "panels installed by elevation and floor, brackets, sealant, access" },
  { name: "Finishing", line: "plaster, tiles" },
  { name: "Steel structures", line: "erection, bolting" },
];

export function Who() {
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
        <ul className="lb-who-grid" aria-label="Trades">
          {TRADES.map((t) => (
            <li key={t.name}>
              <b>{t.name}</b>
              <span className="mono">{t.line}</span>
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
