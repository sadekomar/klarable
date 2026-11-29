/** A plain app window frame for the desktop mocks. */
export function Window({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[14px] border border-line-strong bg-surface shadow-[0_1px_2px_rgb(11_14_20/0.06),0_24px_48px_-24px_rgb(11_14_20/0.28)] ${className}`}
    >
      <div className="flex h-9 items-center gap-3 border-b border-line px-3.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="truncate font-mono text-[11px] text-muted">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

const TONES = {
  green: "bg-green-soft text-green",
  amber: "bg-amber-soft text-amber",
  red: "bg-red-soft text-red",
  blue: "bg-blue-soft text-blue",
  grey: "bg-mist text-muted",
} as const;

export function Pill({
  tone,
  children,
}: {
  tone: keyof typeof TONES;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[11px] leading-4 font-medium whitespace-nowrap ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}
