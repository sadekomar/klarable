// Sheet K-02, the key plan (PAGE.md 5.5, pick 6): Greater Cairo and the Sokhna road with the five sample sites as
// small wall units. Ported from lab A's KeyPlan and recoloured to the v4 tokens. Pure render: the owner island passes
// which site is lit and which state the evening is in. Maadi is a coral dashed slot until its report lands at 18:52,
// then a light blue unit is lowered into it. The crew never enters this drawing.
import type { Ref } from "react";
import { sampleDay, type OwnerSiteKey } from "../foundation";
import styles from "./owner.module.css";

export type EveningState = "waiting" | "reminded" | "sent";

// About 5.5 px per km around central Cairo, north up. Sokhna is far off, so its road is broken.
const PLACES: Record<OwnerSiteKey, { x: number; y: number; label: string; lx: number; ly: number; anchor?: "end" | "middle" }> = {
  tower: { x: 318, y: 166, label: "New Cairo", lx: 318, ly: 150, anchor: "middle" },
  villa: { x: 46, y: 150, label: "Sheikh Zayed", lx: 46, ly: 180, anchor: "middle" },
  warehouse: { x: 470, y: 318, label: "Sokhna", lx: 470, ly: 348, anchor: "middle" },
  office: { x: 318, y: 50, label: "Obour", lx: 346, ly: 59 },
  clinic: { x: 206, y: 206, label: "Maadi", lx: 206, ly: 238, anchor: "middle" },
};

// A site is one wall unit: 1.9 : 1, soft top corners, tighter foot, a bed under it.
const UW = 26;
const UH = 13.6;
const BED = 2.4;
function unit(x: number, y: number) {
  const rt = 2.6;
  const rb = 1.1;
  const l = x - UW / 2;
  const t = y - UH / 2;
  return `M${l + rt} ${t}H${l + UW - rt}A${rt} ${rt} 0 0 1 ${l + UW} ${t + rt}V${t + UH - rb}A${rb} ${rb} 0 0 1 ${l + UW - rb} ${t + UH}H${l + rb}A${rb} ${rb} 0 0 1 ${l} ${t + UH - rb}V${t + rt}A${rt} ${rt} 0 0 1 ${l + rt} ${t}Z`;
}

export type KeyPlanProps = {
  hot: OwnerSiteKey | null;
  onHot: (k: OwnerSiteKey | null) => void;
  state: EveningState;
  /** today's unit has been laid in the band, so Maadi's unit cures to stone */
  cured?: boolean;
  /** Maadi's slot, for the Chaser's eyes */
  lateRef?: Ref<SVGGElement>;
};

export function KeyPlan({ hot, onHot, state, cured = false, lateRef }: KeyPlanProps) {
  return (
    <svg
      className={styles.plan}
      viewBox="-24 0 560 370"
      role="img"
      aria-label="Key plan of Greater Cairo and the Sokhna road with the five sample sites. Sample company. Invented sites."
    >
      <g fill="none" stroke="var(--color-text)" strokeLinecap="round">
        {/* The Nile, drawn as its two banks */}
        <path d="M176 370C182 330 186 300 184 262S178 214 182 176 190 120 184 84 172 30 170 0" strokeOpacity="0.5" strokeWidth="1" />
        <path d="M188 370C194 330 198 300 196 262S190 214 194 176 202 120 196 84 184 30 182 0" strokeOpacity="0.5" strokeWidth="1" />
        {/* Ring Road */}
        <path d="M128 150C126 112 150 90 192 88C238 86 270 106 274 146C278 186 252 214 204 216C160 218 130 194 128 150Z" strokeWidth="1.6" />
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
      <g className={styles.planFaint} aria-hidden="true">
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
        const sentNow = !late || state === "sent";
        const today = late && state === "sent";
        return (
          <g
            key={s.key}
            ref={late ? lateRef : undefined}
            className={styles.place}
            data-site={s.key}
            data-hot={hot === s.key || undefined}
            data-late={(late && !sentNow) || undefined}
            data-today={today || undefined}
            data-cured={(today && cured) || undefined}
            onPointerEnter={(e) => e.pointerType === "mouse" && onHot(s.key)}
            onPointerLeave={(e) => e.pointerType === "mouse" && onHot(null)}
            onClick={() => onHot(hot === s.key ? null : s.key)}
          >
            <rect className={styles.ring} x={p.x - UW / 2 - 6} y={p.y - UH / 2 - 6} width={UW + 12} height={UH + BED + 12} rx="5" />
            {/* the slot: coral, dashed, until the report lands */}
            <path className={styles.slot} d={unit(p.x, p.y)} />
            <g className={styles.block}>
              <rect x={p.x - UW / 2 + 0.6} y={p.y} width={UW - 1.2} height={UH / 2 + BED} rx="1.1" className={styles.blockBed} />
              <path d={unit(p.x, p.y)} className={styles.blockFace} />
            </g>
            <text className={styles.planName} x={p.lx} y={p.ly} textAnchor={p.anchor ?? "start"}>
              {p.label}
            </text>
          </g>
        );
      })}
      {/* North arrow and scale bar */}
      <g stroke="var(--color-text)" fill="none" strokeWidth="1" aria-hidden="true">
        <path d="M24 352V322M24 322l-5 10h10z" fill="var(--color-text)" />
        <path d="M48 352H103M48 348V356M75.5 349V355M103 348V356" />
        <path d="M48 352H75.5" strokeWidth="3" />
      </g>
      <g className={styles.planText} aria-hidden="true">
        <text x="20" y="314">
          N
        </text>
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
