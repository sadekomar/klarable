// Klarable device components for Next.js 16 / React 19. Copy to apps/website/src/components/brand/Wall.tsx
// next to wall.js and wall.d.ts. All geometry and rules come from wall.js; colours are token CSS variables,
// so no hex appears in components. Spec: brand/handoff/device/README.md.
import { wall, countWall, divider, TONE, type Wall as WallGeom, type WallOptions } from "./wall.js";

const v = (t: string) => `var(--color-${t})`;

function Courses({ w, title, className }: { w: WallGeom; title?: string; className?: string }) {
  return (
    <svg viewBox={`0 0 ${w.W} ${w.H}`} width={w.W} height={w.H} className={className}
      role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      {w.mortar.map((m, i) => <rect key={`m${i}`} x={m.x} y={m.y} width={m.w} height={m.h} style={{ fill: v(TONE.mortar) }} />)}
      {w.units.map((u, i) => <path key={`u${i}`} d={u.d} style={{ fill: v(u.tone) }} />)}
      {w.line ? (
        <>
          <path d={`M${w.line.x1} ${w.line.y}H${w.line.x2}`} strokeWidth={w.line.width} style={{ stroke: v(TONE.line), fill: "none" }} />
          <rect x={w.line.tick.x} y={w.line.tick.y} width={w.line.tick.w} height={w.line.tick.h} style={{ fill: v(TONE.line) }} />
        </>
      ) : null}
    </svg>
  );
}

/** A brand wall in running bond (covers, hero band, section art). `today` = units laid in the top course;
 *  only the last of them is Sky. Omit `today` for a plain pattern with no Sky at all. */
export function Wall(props: WallOptions & { title?: string; className?: string }) {
  const { title, className, ...o } = props;
  return <Courses w={wall(o)} title={title} className={className} />;
}

/** A count wall: every unit is one whole day, toothed ends, today the one Sky unit. Throws if the count is off. */
export function CountWall({ days, perCourse = 9, h = 20, title, className }:
  { days: number; perCourse?: number; h?: number; title?: string; className?: string }) {
  return <Courses w={countWall({ days, perCourse, h })} title={title ?? `Day ${days}`} className={className} />;
}

/** Section divider: three units in a mortar bed, the last one Sky. Never a plain hairline. Decorative. */
export function Divider({ h = 14, className }: { h?: number; className?: string }) {
  return <Courses w={divider(h)} className={className} />;
}
