import Image from "next/image";
import { Plate } from "./chrome";
import { Contact } from "./contact";
import { Pdf, PdfCrop } from "./pdf";
import { Strip } from "./strip";

const CREDIT = "Richard Roland Holst, Building Site in Amsterdam, 1891. Rijksmuseum.";

// Hero wall: a full-width strip along the painting's lower edge. The top course runs behind the PDF and stops
// just right of it with today's Sky unit (lowered once at first paint), then the awake block looking up at the report.
const WALL_W = 1136;
const WALL_TODAY = 21;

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
              <Plate>{CREDIT}</Plate>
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

        <div className="lb-hero-m">
          {art === "painting" ? (
            <div className="lb-art-m">
              <Image src="/lab/b/a05-holst-sun-m.jpg" alt="" fill loading="eager" fetchPriority="high" sizes="(max-width: 760px) 100vw, 1px" />
            </div>
          ) : null}
          <PdfCrop dateShort={dateShort} label={label} />
          {art === "painting" ? <p className="lb-credit-m">{CREDIT}</p> : null}
        </div>
      </div>
    </section>
  );
}
