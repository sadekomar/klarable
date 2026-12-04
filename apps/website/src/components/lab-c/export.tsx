import { isMissed, type WallDay } from "./sample-day";

// "Take them all, any time": the export as an object beside the ledger. The file list is built from the same
// working days as the record wall, newest first: one PDF per day and one spreadsheet. Sample company.

type Month = { label: string; days: WallDay[] };

const iso = (d: WallDay) => `${d.y}-${String(d.m + 1).padStart(2, "0")}-${String(d.d).padStart(2, "0")}`;

function FileIcon({ kind }: { kind: "pdf" | "xlsx" }) {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" aria-hidden="true" className="lc-file-ic">
      <path d="M1.5 1.5h8.5l4.5 4.5v12.5h-13z" fill="#fff" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M10 1.5V6h4.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      {kind === "xlsx" ? <path d="M4 10h8M4 13h8M4 16h8M8 9v8" stroke="currentColor" strokeWidth="1" /> : <path d="M4 11h8M4 14h6" stroke="currentColor" strokeWidth="1" />}
    </svg>
  );
}

export function Export({ months }: { months: Month[] }) {
  const days = months
    .flatMap((m) => m.days)
    .filter((d) => !isMissed(d))
    .reverse();
  const shown = days.slice(0, 4);
  const rest = days.length - shown.length;
  return (
    <figure className="lc-card lc-export" aria-label={`Sample export for Tower B: ${days.length} daily reports as PDFs and one spreadsheet.`}>
      <div className="lc-export-head">
        <b>Tower B, New Cairo</b>
        <span className="lc-mono">{days.length} reports</span>
      </div>
      <ul className="lc-export-files lc-mono" aria-hidden="true">
        {shown.map((d) => (
          <li key={iso(d)}>
            <FileIcon kind="pdf" />
            <span>{iso(d)} Daily site report.pdf</span>
          </li>
        ))}
        <li className="lc-export-more">
          <span />
          <span>and {rest} more PDFs</span>
        </li>
        <li>
          <FileIcon kind="xlsx" />
          <span>Tower B, all reports.xlsx</span>
        </li>
      </ul>
      <figcaption className="lc-export-foot lc-mono">Sample company and invented data.</figcaption>
    </figure>
  );
}
