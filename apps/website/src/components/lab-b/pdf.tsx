import type { ReactNode } from "react";
import { SAMPLE, hhmm } from "./sample-day";

export type ReportState = {
  trades: number[];
  equipment: boolean[];
  delayFrom: number;
  delayTo: number;
  photos: boolean[];
};

export const INITIAL: ReportState = {
  trades: SAMPLE.trades.map((t) => t.n),
  equipment: SAMPLE.equipment.map(() => true),
  delayFrom: SAMPLE.delay.from,
  delayTo: SAMPLE.delay.to,
  photos: Array.from({ length: SAMPLE.photos }, () => true),
};

export type RowKey = "Weather" | "Manpower" | "Equipment" | "Work done" | "Delays" | "Photos" | "Tomorrow";

export const total = (s: ReportState) => s.trades.reduce((a, b) => a + b, 0);

function Row({ k, lift, wet, children }: { k: RowKey; lift?: RowKey | null; wet?: Partial<Record<RowKey, number>>; children: ReactNode }) {
  const rev = wet?.[k] ?? 0;
  return (
    <div className="pr" data-k={k} data-lift={lift === k}>
      <dt>{k}</dt>
      <dd key={rev} className={rev ? "wet" : undefined}>
        {children}
      </dd>
    </div>
  );
}

/** The sample daily report, page 1. Pure: the same markup on the server and inside the Try-it island. */
export function Pdf({
  dateLong,
  dateShort,
  label,
  state = INITIAL,
  lift = null,
  wet,
  seal = null,
  className = "",
}: {
  dateLong: string;
  dateShort: string;
  label: string;
  state?: ReportState;
  lift?: RowKey | null;
  wet?: Partial<Record<RowKey, number>>;
  seal?: null | "static" | "press";
  className?: string;
}) {
  const n = total(state);
  const eq = SAMPLE.equipment.filter((_, i) => state.equipment[i]);
  const photos = state.photos.filter(Boolean).length;
  return (
    <figure className={`pdf ${className}`} role="img" aria-label={label} data-nosnippet="">
      <div className="phead">
        <div>
          <div className="pco">{SAMPLE.company}</div>
          <div className="ptitle">Daily site report</div>
        </div>
        <div className="pmeta">{dateShort}</div>
      </div>
      <div className="psite">
        <b>{SAMPLE.site}</b>
        <span>{dateLong}</span>
        <span className="psent">
          Sent by {SAMPLE.engineer}, {SAMPLE.sent}
        </span>
      </div>
      <dl className="prows">
        <Row k="Weather" lift={lift} wet={wet}>
          {SAMPLE.weather}
        </Row>
        <Row k="Manpower" lift={lift} wet={wet}>
          <b className="pnum">{n} on site</b>
          <small>{SAMPLE.trades.map((t, i) => `${t.label} ${state.trades[i]}`).join(" · ")}</small>
        </Row>
        <Row k="Equipment" lift={lift} wet={wet}>
          {eq.length ? eq.join(" · ") : "None on site"}
        </Row>
        <Row k="Work done" lift={lift} wet={wet}>
          {SAMPLE.work[0]}
          <small>{SAMPLE.work.slice(1).join(" · ")}</small>
        </Row>
        <Row k="Delays" lift={lift} wet={wet}>
          {SAMPLE.delay.what}, {hhmm(state.delayFrom)} to {hhmm(state.delayTo)}
          <small>{SAMPLE.test}</small>
        </Row>
        <Row k="Photos" lift={lift} wet={wet}>
          <span className="thumbs">
            {Array.from({ length: Math.min(4, photos) }, (_, i) => (
              <i key={i} />
            ))}
            <em>{photos}</em>
          </span>
        </Row>
        <Row k="Tomorrow" lift={lift} wet={wet}>
          {SAMPLE.tomorrow}
        </Row>
      </dl>
      <div className="pfoot">
        <span>
          Sent by {SAMPLE.engineer}, {SAMPLE.sent}
        </span>
        <span>Page 1 of 3</span>
      </div>
      {seal ? (
        <div className="seal" data-press={seal === "press"} aria-hidden="true">
          <span>Sent</span>
          <b>{SAMPLE.sent}</b>
        </div>
      ) : null}
    </figure>
  );
}

/** The phone's first-screen crop: site and short date, sender line, 26 on site, the crane delay. */
export function PdfCrop({ dateShort, label }: { dateShort: string; label: string }) {
  return (
    <figure className="pdf crop" role="img" aria-label={label} data-nosnippet="">
      <div className="psite">
        <div className="cr1">
          <b>{SAMPLE.site}</b>
          <span>{dateShort}</span>
        </div>
        <span className="psent">
          Sent by {SAMPLE.engineer}, {SAMPLE.sent}
        </span>
      </div>
      <dl className="prows">
        <div className="pr">
          <dt>Manpower</dt>
          <dd>
            <b>26 on site</b>
          </dd>
        </div>
        <div className="pr">
          <dt>Delays</dt>
          <dd>
            {SAMPLE.delay.what}, {hhmm(SAMPLE.delay.from)} to {hhmm(SAMPLE.delay.to)}
          </dd>
        </div>
      </dl>
    </figure>
  );
}
