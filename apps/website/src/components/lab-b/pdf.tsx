import { Fragment, type ReactNode } from "react";
import { SAMPLE, hhmm } from "./sample-day";

/** Four small line drawings for the sample photos (code-drawn, no real photos exist yet). */
export function PhotoArt({ i }: { i: number }) {
  const k = i % 4;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#7C8799" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
      {k === 0 ? (
        // blockwork
        <>
          <path d="M6 30h28M6 25h28M6 20h20" />
          <path d="M14 30v-5M24 30v-5M10 25v-5M20 25v-5" />
        </>
      ) : k === 1 ? (
        // tower crane: lattice mast, jib, counter-jib with its weight, apex ties, trolley and hook block
        <>
          <path d="M17 35V9M21 35V9M17 35l4-4-4-4 4-4-4-4 4-4-4-4" />
          <path d="M19 4v5M8 9h29M8 12h29M8 9v3M37 9v3" />
          <path d="M19 4L8 9M19 4l18 5" />
          <path d="M9 12h5v3H9z" />
          <path d="M30 12v9" />
          <path d="M28.5 21h3v2.5h-3z" />
          <path d="M14 35h10" />
        </>
      ) : k === 2 ? (
        // riser with a valve
        <>
          <path d="M20 6v28M15 6v28" />
          <circle cx="17.5" cy="20" r="4" />
        </>
      ) : (
        // slab formwork on props
        <path d="M6 14h28M6 14v4M34 14v4M10 18v14M30 18v14M20 18v14" />
      )}
    </svg>
  );
}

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

function Row({ k, lift, wet, children }: { k: RowKey; lift?: RowKey | null; wet?: RowKey[]; children: ReactNode }) {
  return (
    <div className="pr" data-k={k} data-lift={lift === k} data-wet={wet?.includes(k) ?? false}>
      <dt>{k}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/** The seal: ink circle, "Sent" over the send time. Sits in the clear space right of the sender line. */
export function Seal({ press }: { press: "load" | "press" | "static" }) {
  return (
    <span className="seal" data-press={press} aria-hidden="true">
      <span>Sent</span>
      <b>{SAMPLE.sent}</b>
    </span>
  );
}

/** The sender line. Before Send it says so; at Send the name and time are written in. */
export function SenderLine({ sent }: { sent: boolean }) {
  return sent ? (
    <span className="psent" data-sent="true">
      Sent by {SAMPLE.engineer}, {SAMPLE.sent}
    </span>
  ) : (
    <span className="psent" data-sent="false">
      Not sent yet
    </span>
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
  sent = true,
  seal = null,
  className = "",
  foot = `${SAMPLE.company}, daily site report`,
}: {
  dateLong: string;
  dateShort: string;
  label: string;
  state?: ReportState;
  lift?: RowKey | null;
  wet?: RowKey[];
  sent?: boolean;
  seal?: null | "load" | "static" | "press";
  className?: string;
  foot?: string;
}) {
  const n = total(state);
  const eq = SAMPLE.equipment.filter((_, i) => state.equipment[i]);
  const photos = state.photos.filter(Boolean).length;
  return (
    <figure className={`pdf ${className}`} role="img" aria-label={label} data-nosnippet="" data-press={seal === "press" ? "" : undefined} data-draft={sent ? undefined : ""}>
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
        <SenderLine sent={sent} />
        {seal ? <Seal press={seal} /> : null}
      </div>
      <dl className="prows">
        <Row k="Weather" lift={lift} wet={wet}>
          {SAMPLE.weather}
        </Row>
        <Row k="Manpower" lift={lift} wet={wet}>
          <b className="pnum">{n} on site</b>
          <small>
            {SAMPLE.trades.map((t, i) => (
              <Fragment key={t.key}>
                {i ? "\u00a0· " : null}
                <span className="nw">
                  {t.label}&nbsp;{state.trades[i]}
                </span>
              </Fragment>
            ))}
          </small>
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
            {state.photos
              .map((on, i) => (on ? i : -1))
              .filter((i) => i >= 0)
              .slice(0, 4)
              .map((i) => (
                <i key={i}>
                  <PhotoArt i={i} />
                </i>
              ))}
            <em>{photos}</em>
          </span>
        </Row>
        <Row k="Tomorrow" lift={lift} wet={wet}>
          {SAMPLE.tomorrow}
        </Row>
      </dl>
      <div className="pfoot">
        <span>{foot}</span>
        {sent ? null : <span>Draft</span>}
      </div>
    </figure>
  );
}

/** The phone's first-screen crop: site and short date, sender line, 26 on site, the crane delay. */
export function PdfCrop({ dateShort, label }: { dateShort: string; label: string }) {
  return (
    <figure className="pdf crop" role="img" aria-label={label} data-nosnippet="">
      <div className="psite">
        <b>{SAMPLE.site}</b>
        <span className="cr-date">{dateShort}</span>
        <span className="psent">
          Sent by {SAMPLE.engineer}, {SAMPLE.sent}
        </span>
        <Seal press="load" />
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
      <p className="pfoot">Sample company and invented data.</p>
    </figure>
  );
}
