import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { Contact } from "./contact";
import { FootBlock } from "./foot-block";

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
          <a href="#about">About</a>
        </nav>
        <div className="lb-nav-cta">
          <Contact size="sm" topic="Klarable Field" />
        </div>
      </div>
    </header>
  );
}

export function LabFooter() {
  return (
    <footer className="lb-foot">
      <div className="wrap">
        <div className="lb-foot-grid">
          <div>
            <Wordmark ascender={22} />
            <p className="lb-foot-line">
              Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.
            </p>
            <p className="lb-foot-line lb-foot-sign">
              <FootBlock />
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
                <a href="#about">About</a>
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
