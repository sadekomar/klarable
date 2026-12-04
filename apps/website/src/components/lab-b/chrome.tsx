import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { Contact } from "./contact";
import { wall } from "@/components/brand/wall.js";

/** Art credit as a museum label: a plain white card with one hairline. */
export function Plate({ children }: { children: string }) {
  return <p className="lb-plate">{children}</p>;
}

export function LabHeader() {
  return (
    <header className="lb-nav">
      <div className="wrap lb-nav-in">
        <Link href="/lab/b" aria-label="Klarable home" className="press" style={{ display: "inline-flex", minHeight: 44, alignItems: "center" }}>
          <Wordmark ascender={22} />
        </Link>
        <nav aria-label="Main" className="lb-nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#daily-site-report">Sample report</a>
          <Link href="/about">About</Link>
        </nav>
        <div className="lb-nav-cta">
          <Contact size="sm" topic="Klarable Field" />
        </div>
      </div>
    </header>
  );
}

/** The footer's wall, complete and still: two full courses and today's, ending in its one Sky unit. */
function FootCourse() {
  const g = wall({ W: 1440, h: 22, rows: 2, today: 19, seed: 9, line: false, mono: true });
  return (
    <svg viewBox={`0 0 ${g.W} ${g.H}`} aria-hidden="true" preserveAspectRatio="xMidYMax slice">
      {g.mortar.map((m, i) => (
        <rect key={i} className="u-mortar" x={m.x} y={m.y} width={m.w} height={m.h} />
      ))}
      {g.units.map((u, i) => (
        <path key={i} d={u.d} className={u.sky ? "u-sky" : "u-face1"} />
      ))}
    </svg>
  );
}

export function LabFooter() {
  return (
    <footer className="lb-foot">
      <div className="lb-foot-wall">
        <FootCourse />
      </div>
      <div className="wrap">
        <div className="lb-foot-grid">
          <div>
            <Wordmark ascender={22} />
            <p className="lb-foot-line">
              Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.
            </p>
            <p className="lb-foot-line" style={{ color: "var(--ink)" }}>
              Built one day at a time.
            </p>
          </div>
          <div>
            <h3>Klarable Field</h3>
            <ul>
              <li>
                <a href="#how-it-works">How it works</a>
              </li>
              <li>
                <a href="#daily-site-report">Sample daily report</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Talk to us</h3>
            <ul>
              <li>
                <a href="mailto:contact@klarable.com">contact@klarable.com</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="lb-foot-bottom note">
          <span data-nosnippet="">Mock-ups on this page use a sample company and invented data.</span>
          <span>Lab B, Sunlit site</span>
        </div>
      </div>
    </footer>
  );
}
