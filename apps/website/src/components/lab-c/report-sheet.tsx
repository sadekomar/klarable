import { COMPANY, DELAYS, ENGINEER, EQUIPMENT, PHOTOS, SENT, SITE, TOMORROW, TRADES, WEATHER, WORK, type SampleDate } from "./sample-day";

// The evening PDF: one object used in the hero, the try-it stage, the record and the close. No crew on it and
// no colour keys on its rows. Works on the server and inside client islands (no hooks).

export type PartId = "manpower" | "equipment" | "delays" | "photos";
export type PartState = "empty" | "wet" | "dry";

export type ReportValues = {
  trades: Record<string, number>;
  equipment: Record<string, boolean>;
  delayFrom: string;
  delayTo: string;
  /** False until the engineer adds the crane delay (try-it only). */
  delay: boolean;
  photos: number;
};

export const DEFAULT_VALUES: ReportValues = {
  trades: Object.fromEntries(TRADES.map((t) => [t.id, t.n])),
  equipment: Object.fromEntries(EQUIPMENT.map((e) => [e.id, true])),
  delayFrom: DELAYS.crane.from,
  delayTo: DELAYS.crane.to,
  delay: true,
  photos: PHOTOS,
};

export const total = (v: ReportValues) => Object.values(v.trades).reduce((a, b) => a + b, 0);

const ALL_DRY: Record<PartId, PartState> = { manpower: "dry", equipment: "dry", delays: "dry", photos: "dry" };

export function Seal({ pressed = true }: { pressed?: boolean }) {
  return (
    <div className={`lc-seal ${pressed ? "is-pressed" : ""}`} aria-hidden="true">
      <span>Sent</span>
      <span>{SENT}</span>
    </div>
  );
}

function Value({ state, ink, lines = 2, children }: { state: PartState; ink?: number; lines?: 1 | 2; children: React.ReactNode }) {
  // A blank takes the same height as the filled row, so filling the report never moves the sheet.
  if (state === "empty")
    return (
      <span className={`lc-blank lc-blank-${lines}`} aria-label="Not filled in yet">
        <i />
        {lines === 2 && <i />}
      </span>
    );
  return (
    <span key={ink} className={state === "wet" ? "lc-wet" : "lc-dry"}>
      {children}
    </span>
  );
}

export function ReportSheet({
  date,
  values = DEFAULT_VALUES,
  parts = ALL_DRY,
  sent = true,
  seal = false,
  sealPressed = true,
  senderWet = false,
  ink = {},
  active,
  crop = false,
  strip = false,
  className = "",
  label,
}: {
  date: SampleDate;
  values?: ReportValues;
  parts?: Record<PartId, PartState>;
  sent?: boolean;
  seal?: boolean;
  sealPressed?: boolean;
  senderWet?: boolean;
  /** Bumps per part so a changed value shows in wet ink again. */
  ink?: Partial<Record<PartId, number>>;
  active?: PartId | null;
  crop?: boolean;
  /** A crop that also keeps the equipment and photos rows: the live strip under the phone. */
  strip?: boolean;
  className?: string;
  label?: string;
}) {
  const people = total(values);
  const machines = EQUIPMENT.filter((e) => values.equipment[e.id]).map((e) => e.label);
  const row = (id: PartId | null, term: string, body: React.ReactNode) => (
    <div className={`lc-row ${id && active === id ? "is-active" : ""}`} data-part={id ?? undefined}>
      <dt>{term}</dt>
      <dd>{body}</dd>
    </div>
  );
  const name =
    label ??
    `Sample daily report for ${SITE}, ${date.long}: ${people} people on site, ${values.delay ? `tower crane stopped by wind from ${values.delayFrom} to ${values.delayTo}` : "MEP pressure test failed at 13:30"}${sent ? `, sent by ${ENGINEER} at ${SENT}` : ""}.`;

  return (
    <figure className={`lc-sheet ${crop ? "is-crop" : ""} ${strip ? "is-strip" : ""} ${className}`} role="img" aria-label={name} data-nosnippet="">
      {!crop && (
        <div className="lc-sheet-head">
          <span className="lc-mono">{COMPANY}</span>
          <span className="lc-mono">{date.short}</span>
        </div>
      )}
      {!crop && <div className="lc-sheet-title">Daily site report</div>}
      <div className="lc-sheet-site">
        {seal && <Seal pressed={sealPressed} />}
        <div className="lc-sheet-siterow">
          <b>{SITE}</b>
          {crop && !strip && <span className="lc-mono">{date.short}</span>}
        </div>
        {strip && <span className="lc-sheet-date lc-mono">{date.short}</span>}
        {!crop && <span className="lc-sheet-date">{date.long}</span>}
        <span className={`lc-sheet-sender ${sent ? "" : "is-pending"}`}>
          {sent ? (
            <span className={senderWet ? "lc-wet" : undefined}>
              Sent by {ENGINEER}, {SENT}
            </span>
          ) : (
            <span className="lc-blank lc-blank-one" aria-label="Not sent yet">
              <i />
            </span>
          )}
        </span>
      </div>
      <dl className="lc-rows">
        {!crop && row(null, "Weather", WEATHER)}
        {row(
          "manpower",
          "Manpower",
          <Value state={parts.manpower} ink={ink.manpower} lines={crop ? 1 : 2}>
            <b>{people} on site</b>
            {!crop && <small>{TRADES.map((t) => `${t.label}\u00a0${values.trades[t.id]}`).join(" · ")}</small>}
          </Value>,
        )}
        {(!crop || strip) &&
          row(
            "equipment",
            "Equipment",
            <Value state={parts.equipment} ink={ink.equipment} lines={1}>
              {machines.length ? machines.join(" · ") : "None on site"}
            </Value>,
          )}
        {!crop && row(null, "Work done", <>
          <span>{WORK[0]}</span>
          <small>{WORK.slice(1).join(" · ")}</small>
        </>)}
        {row(
          "delays",
          "Delays",
          <Value state={parts.delays} ink={ink.delays}>
            {values.delay && (
              <span>
                {DELAYS.crane.what}, {values.delayFrom} to {values.delayTo}
              </span>
            )}
            {values.delay ? !crop && <small>{DELAYS.test}</small> : <span>{DELAYS.test}</span>}
          </Value>,
        )}
        {(!crop || strip) &&
          row(
            "photos",
            "Photos",
            <Value state={parts.photos} ink={ink.photos} lines={1}>
              <span className="lc-thumbs">
                {Array.from({ length: Math.min(4, values.photos) }, (_, i) => (
                  <i key={i} />
                ))}
                <span className="lc-mono">{values.photos}</span>
              </span>
            </Value>,
          )}
        {!crop && row(null, "Tomorrow", TOMORROW)}
      </dl>
      {!crop && (
        <div className="lc-sheet-foot lc-mono">
          <span>Klarable Field</span>
          <span>Page 1 of 3</span>
        </div>
      )}
    </figure>
  );
}
