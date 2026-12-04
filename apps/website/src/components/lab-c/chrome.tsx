import { Wordmark } from "@/components/brand/Logo";
import { BOOK_HREF, EMAIL } from "./book";

export const CALL = "Call +20 [number]";

export function LabHeader() {
  return (
    <header className="lc-header">
      <div className="lc-container lc-header-in">
        <a href="#top" aria-label="Klarable home" className="lc-header-logo">
          <Wordmark ascender={22} />
        </a>
        <nav aria-label="Main" className="lc-nav">
          <a href="#how-it-works">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#questions">Questions</a>
          <a href="#about">About</a>
        </nav>
        <a href={BOOK_HREF} data-book="" className="lc-btn lc-btn-sm lc-press">
          <span className="lc-hide-sm">Book a 30-minute demo</span>
          <span className="lc-show-sm">Book a demo</span>
        </a>
      </div>
    </header>
  );
}

export function LabFooter({ confirm }: { confirm: boolean }) {
  return (
    <footer className="lc-footer">
      <div className="lc-container">
        <div className="lc-footer-in">
          <div className="lc-footer-brand">
            <Wordmark ascender={26} />
            <p>Klarable makes operations software for construction, contracting and trading companies. Klarable Field, for daily site reports, is the first.</p>
            <p className="lc-footer-line">Built one day at a time.</p>
          </div>
          <div className="lc-footer-cols">
            <div>
              <h3>Klarable Field</h3>
              <a href="#how-it-works">How it works</a>
              <a href="#try-it">Sample daily report</a>
              <a href="#questions">Questions</a>
            </div>
            <div>
              <h3>Talk to us</h3>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              {confirm && <span className="lc-placeholder">+20 [number]</span>}
            </div>
          </div>
        </div>
        <div className="lc-footer-base">
          <p data-nosnippet="">Mock-ups on this page use a sample company and invented data.</p>
          <p>
            Art: William Henry Fox Talbot, 1844, The Met. Unknown photographer, 1912, Library of Congress. Angelo Rizzuto, 1959, Library of Congress. American Colony Photo Dept., 1934, Library of Congress.
          </p>
        </div>
      </div>
    </footer>
  );
}
