// Sheet K-02, the key plan (PAGE.md 5.5, pick 6): Greater Cairo and the Sokhna road with the five sample sites as
// small wall units. Ported from lab A's KeyPlan and recoloured to the v4 tokens. Pure render: the owner island passes
// which site is lit and which state the evening is in. Maadi is a coral dashed slot until its report lands at 18:52;
// then its outline inks in and a light blue unit, today's report, is lowered into it and stays light blue. A click on a
// site opens its report in the panel. The crew never enters this drawing.
import type { Ref } from "react";
import { sampleDay, type OwnerSiteKey } from "../foundation";
import styles from "./owner.module.css";

export type EveningState = "waiting" | "reminded" | "sent";

type Label = { x: number; y: number; anchor?: "end" | "middle" };

// About 5.5 px per km around central Cairo, north up. Sokhna is far off, so its road is broken. Each name sits clear
// of every line, at both sizes: `d` on desktop, `p` on phones, where the names are set larger (11 px or more on a
// 358 px plan) and the secondary labels are dropped.
const PLACES: Record<OwnerSiteKey, { x: number; y: number; label: string; d: Label; p: Label }> = {
  tower: {
    x: 318,
    y: 166,
    label: "New Cairo",
    d: { x: 343, y: 177 },
    p: { x: 343, y: 182 },
  },
  villa: {
    x: 46,
    y: 150,
    label: "Sheikh Zayed",
    d: { x: 46, y: 180, anchor: "middle" },
    p: { x: -18, y: 186 },
  },
  warehouse: {
    x: 470,
    y: 318,
    label: "Sokhna",
    d: { x: 470, y: 348, anchor: "middle" },
    p: { x: 470, y: 354, anchor: "middle" },
  },
  office: {
    x: 318,
    y: 50,
    label: "Obour",
    d: { x: 346, y: 59 },
    p: { x: 344, y: 62 },
  },
  clinic: {
    x: 206,
    y: 206,
    label: "Maadi",
    d: { x: 220, y: 246 },
    p: { x: 218, y: 256 },
  },
};

/** Maadi's slot is drawn larger than a laid site, so the one gap on the sheet is the first thing the eye finds. */
const LATE_SCALE = 1.45;

// A site is one wall unit: 1.9 : 1, soft top corners, tighter foot, a bed under it.
const UW = 26;
const UH = 13.6;
const BED = 2.4;
function unit(x: number, y: number, k = 1) {
  const w = UW * k;
  const h = UH * k;
  const rt = 2.6 * k;
  const rb = 1.1 * k;
  const l = x - w / 2;
  const t = y - h / 2;
  return `M${l + rt} ${t}H${l + w - rt}A${rt} ${rt} 0 0 1 ${l + w} ${t + rt}V${t + h - rb}A${rb} ${rb} 0 0 1 ${l + w - rb} ${t + h}H${l + rb}A${rb} ${rb} 0 0 1 ${l} ${t + h - rb}V${t + rt}A${rt} ${rt} 0 0 1 ${l + rt} ${t}Z`;
}

export type KeyPlanProps = {
  hot: OwnerSiteKey | null;
  onHot: (k: OwnerSiteKey | null) => void;
  /** a site on the plan was clicked or tapped */
  onPick?: (k: OwnerSiteKey, pointerType: string) => void;
  state: EveningState;
  /** Maadi's report has landed on the plan (on phones this waits until the plan is in view) */
  landed: boolean;
  /** Maadi's slot, for the Chaser's eyes */
  lateRef?: Ref<SVGGElement>;
};

export function KeyPlan({ hot, onHot, onPick, state, landed, lateRef }: KeyPlanProps) {
  return (
    <svg
      className={styles.plan}
      viewBox="-24 0 560 370"
      role="img"
      aria-label="Key plan of Greater Cairo and the Sokhna road with the five sample sites. Sample company. Invented sites."
    >
      <g fill="none" stroke="var(--color-text)" strokeLinecap="round">
        {/* The Nile, drawn as its two banks */}
        <path
          d="M176 370C182 330 186 300 184 262S178 214 182 176 190 120 184 84 172 30 170 0"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <path
          d="M188 370C194 330 198 300 196 262S190 214 194 176 202 120 196 84 184 30 182 0"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        {/* Ring Road */}
        <path
          d="M128 150C126 112 150 90 192 88C238 86 270 106 274 146C278 186 252 214 204 216C160 218 130 194 128 150Z"
          strokeWidth="1.6"
        />
        {/* 26th of July corridor to Sheikh Zayed; the Ismailia road to Obour */}
        <path d="M128 148C100 146 80 150 60 150" strokeWidth="1.1" />
        <path d="M258 108C282 92 300 72 318 58M318 58L336 34" strokeWidth="1.1" />
        {/* Suez road, east past New Cairo */}
        <path d="M268 132C320 136 400 132 520 128" strokeWidth="1.1" strokeDasharray="7 3" />
        {/* New Cairo spur and the Sokhna road, broken for its length */}
        <path d="M272 162C290 164 304 166 318 166" strokeWidth="1.1" />
        <path d="M318 166C340 190 360 212 380 236M402 262C424 286 446 304 470 318" strokeWidth="1.1" />
        <path d="M376 252L396 240M384 260L404 248" strokeWidth="1.1" />
      </g>
      <g className={`${styles.planFaint} ${styles.forDesktop}`} aria-hidden="true">
        <text x="164" y="40" textAnchor="end">
          Nile
        </text>
        <text x="124" y="94" textAnchor="end">
          Ring Road
        </text>
        <text x="512" y="120" textAnchor="end">
          Suez road
        </text>
        <text x="404" y="232">
          Sokhna road,
        </text>
        <text x="404" y="247">
          not to scale
        </text>
      </g>
      {sampleDay.ownerSites.map((s) => {
        const p = PLACES[s.key];
        const late = s.sent === null;
        const sentNow = !late || landed;
        const today = late && landed;
        const k = late ? LATE_SCALE : 1;
        return (
          <g
            key={s.key}
            ref={late ? lateRef : undefined}
            className={styles.place}
            data-site={s.key}
            data-hot={hot === s.key || undefined}
            data-late={(late && !sentNow) || undefined}
            data-reminded={(late && !sentNow && state !== "waiting") || undefined}
            data-today={today || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && onHot(s.key)}
            onPointerLeave={(e) => e.pointerType === "mouse" && onHot(null)}
            onClick={(e) => {
              const type = (e.nativeEvent as PointerEvent).pointerType || "mouse";
              if (onPick) onPick(s.key, type);
              else onHot(hot === s.key ? null : s.key);
            }}
          >
            <rect
              className={styles.ring}
              x={p.x - (UW * k) / 2 - 6}
              y={p.y - (UH * k) / 2 - 6}
              width={UW * k + 12}
              height={UH * k + BED + 12}
              rx="5"
            />
            {/* the slot: coral, dashed, until the report lands; a soft coral halo breathes round it while it waits */}
            {late && <path className={styles.halo} d={unit(p.x, p.y, k)} />}
            <path className={styles.slot} d={unit(p.x, p.y, k)} />
            <g className={styles.block}>
              <rect
                x={p.x - (UW * k) / 2 + 0.6}
                y={p.y}
                width={UW * k - 1.2}
                height={(UH * k) / 2 + BED}
                rx="1.1"
                className={styles.blockBed}
              />
              <path d={unit(p.x, p.y, k)} className={styles.blockFace} />
            </g>
            {late && <path className={styles.ink} d={unit(p.x, p.y, k)} pathLength={1} />}
            <text
              className={`${styles.planName} ${styles.forDesktop}`}
              x={p.d.x}
              y={p.d.y}
              textAnchor={p.d.anchor ?? "start"}
            >
              {p.label}
            </text>
            <text
              className={`${styles.planName} ${styles.forPhone}`}
              x={p.p.x}
              y={p.p.y}
              textAnchor={p.p.anchor ?? "start"}
            >
              {p.label}
            </text>
          </g>
        );
      })}
      {/* North arrow and scale bar (the bar's figures are desktop only) */}
      <text className={styles.north} x="24" y="314" textAnchor="middle" aria-hidden="true">
        N
      </text>
      <g stroke="var(--color-text)" fill="none" strokeWidth="1" aria-hidden="true">
        <path d="M24 352V322M24 322l-5 10h10z" fill="var(--color-text)" />
        <g className={styles.forDesktop}>
          <path d="M48 352H103M48 348V356M75.5 349V355M103 348V356" />
          <path d="M48 352H75.5" strokeWidth="3" />
        </g>
      </g>
      <g className={`${styles.planText} ${styles.forDesktop}`} aria-hidden="true">
        <text x="46" y="340">
          0
        </text>
        <text x="92" y="340">
          10 km
        </text>
      </g>
    </svg>
  );
}
