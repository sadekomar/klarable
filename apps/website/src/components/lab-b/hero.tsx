import Image from "next/image";
import { ContactButton } from "@/components/site/contact-button";
import { Plate } from "./chrome";
import { Pdf, PdfCrop } from "./pdf";
import { Strip } from "./strip";

const CREDIT = "Richard Roland Holst, Building Site in Amsterdam, 1891. Rijksmuseum.";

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
            <ContactButton topic="Klarable Field" />
            <a className="tl" href="#daily-site-report">
              See a sample daily report
            </a>
          </div>
          <p className="lb-status mono">Free sample report, no email needed</p>
        </div>

        <div className="lb-stage">
          {art === "painting" ? (
            <div className="lb-art">
              <Image src="/lab/b/a05-holst-light.jpg" alt="" fill priority sizes="(max-width: 1200px) 100vw, 1136px" />
              <Plate>{CREDIT}</Plate>
            </div>
          ) : null}
          <div className="lb-obj">
            <Pdf dateLong={dateLong} dateShort={dateShort} label={label} />
            <Strip W={600} h={20} rows={2} today={11} look={{ x: -0.6, y: -0.8 }} />
          </div>
        </div>

        <div className="lb-hero-m">
          <PdfCrop dateShort={dateShort} label={label} />
          {art === "painting" ? (
            <div className="lb-art-m">
              <Image src="/lab/b/a05-holst-light.jpg" alt="" fill sizes="100vw" />
              <Plate>{CREDIT}</Plate>
            </div>
          ) : null}
        </div>

        <p className="lb-method mono center">Sample company and invented data.</p>
      </div>
      <p className="lb-risk wrap center">Start with one site. Nobody pays per person.</p>
    </section>
  );
}
