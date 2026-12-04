import Image from "next/image";
import { Contact } from "./contact";
import { Pdf, PdfCrop } from "./pdf";
import { Strip } from "./strip";

const CREDIT = "Richard Roland Holst, Building Site in Amsterdam, 1891. Rijksmuseum.";

// Hero wall: a full-width strip along the painting's lower edge. Round 3: the painting runs down behind today's
// course, so the course is being built in the pit, not stopping at a white hole. Today's course runs under the PDF
// (which stands left of centre, leaving the barrow man in view) and ends in today's Sky unit, lowered once at first
// paint, with the awake block on the next unit's place, looking up at the report.
const WALL_W = 1136;
const WALL_TODAY = 13;

export function Hero({ dateLong, dateShort, label, art }: { dateLong: string; dateShort: string; label: string; art: "painting" | "none" }) {
  return (
    <section className="lb-hero" aria-labelledby="lb-h1">
      <div className="wrap">
        <div className="lb-hero-text">
          <h1 id="lb-h1" className="h1">
            Your site engineers send the daily report. You read it by evening.
          </h1>
          <p className="lb-hero-sub">
            Klarable Field is a daily site report app for construction and contracting companies. Your site engineers fill it in on their phones:
            manpower, equipment, work done, delays and photos. You get one PDF per site, with the engineer&apos;s name and send time on it.
          </p>
          <div className="lb-actions">
            <Contact topic="Klarable Field" />
            <a className="tl" href="#daily-site-report">
              See a sample daily report
            </a>
          </div>
          <p className="lb-status">Start with one site. Nobody pays per person.</p>
        </div>

        <div className="lb-stage" data-art={art}>
          {art === "painting" ? (
            <div className="lb-art">
              <Image src="/lab/b/a05-holst-pit.jpg" alt="" fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 1px, (max-width: 1200px) 100vw, 1136px" />
            </div>
          ) : (
            <div className="lb-art lb-art-none" />
          )}
          <div className="lb-hero-wall">
            <Strip W={WALL_W} h={20} rows={2} today={WALL_TODAY} look={{ x: -0.9, y: -1 }} fluid />
          </div>
          <div className="lb-obj">
            <Pdf dateLong={dateLong} dateShort={dateShort} label={label} seal="load" className="hero" foot="Sample company and invented data." />
          </div>
        </div>
        {art === "painting" ? <p className="lb-caption lb-caption-d mono">{CREDIT}</p> : null}

        <div className="lb-hero-m">
          {art === "painting" ? (
            <div className="lb-art-m">
              <Image src="/lab/b/a05-holst-sun-m.jpg" alt="" fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 100vw, 1px" />
            </div>
          ) : null}
          <PdfCrop dateShort={dateShort} label={label} />
          {art === "painting" ? <p className="lb-caption mono">{CREDIT}</p> : null}
        </div>
      </div>
    </section>
  );
}
