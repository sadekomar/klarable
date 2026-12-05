// The tuning panel (CREW-LIFE.md 12): `?tune` on any page with a stage, dev builds only. stage.tsx imports it behind
// `process.env.NODE_ENV !== "production"`, so it is never in the production bundle. Sliders for the springs, hops,
// squash, the pet thresholds and purr, the idle and sleep times and the flick threshold; a replay button for each
// beat; "Copy values"; the values live in the URL hash (#tune=key:value,...).
import { crewBus } from "./bus";
import type { StageHandle } from "./engine";
import { TUNE, TUNE_DEFAULTS, type TuneKey } from "./params";

type Range = [number, number, number];
const RANGES: Partial<Record<TuneKey, Range>> = {
  gravity: [6, 30, 0.5],
  hopScale: [0.3, 2, 0.05],
  squashMin: [0.6, 1, 0.01],
  squashK: [0, 0.08, 0.001],
  still: [1000, 15000, 500],
  drowsy: [2000, 30000, 500],
  asleep: [4000, 90000, 1000],
  sleepStagger: [0, 1500, 50],
  sleepBreath: [0, 60000, 1000],
  flick: [800, 6000, 100],
  wakeScroll: [100, 2000, 50],
  near: [60, 400, 10],
  wakeNear: [40, 400, 10],
  petMinRun: [2, 40, 1],
  petMinSpeed: [20, 400, 10],
  petMaxSpeed: [200, 2000, 20],
  holdMs: [100, 800, 20],
  purrSy: [0, 0.03, 0.001],
  purrX: [0, 0.02, 0.001],
  tickleSpeed: [300, 2000, 20],
  pickNet: [4, 40, 1],
  homeMs: [500, 15000, 250],
  dizzyImpact: [2, 15, 0.5],
  closerW: [3, 30, 0.5],
  closerZ: [0.3, 1.2, 0.01],
  counterW: [3, 30, 0.5],
  counterZ: [0.3, 1.2, 0.01],
  chaserW: [3, 30, 0.5],
  chaserZ: [0.3, 1.2, 0.01],
  plannerW: [3, 30, 0.5],
  plannerZ: [0.3, 1.2, 0.01],
};

let mounted = false;

function readHash() {
  const m = /tune=([^&]*)/.exec(location.hash);
  if (!m?.[1]) return;
  for (const pair of decodeURIComponent(m[1]).split(",")) {
    const [k, v] = pair.split(":");
    if (k && k in TUNE && v !== undefined && Number.isFinite(+v)) (TUNE as Record<string, number>)[k] = +v;
  }
}

function changed() {
  return (Object.keys(TUNE) as TuneKey[]).filter((k) => TUNE[k] !== TUNE_DEFAULTS[k]).map((k) => `${k}:${TUNE[k]}`);
}

function writeHash() {
  const v = changed();
  history.replaceState(null, "", v.length ? `#tune=${encodeURIComponent(v.join(","))}` : location.pathname + location.search);
}

const firstStage = () => {
  for (const el of document.querySelectorAll<HTMLElement & { crew?: StageHandle }>("[data-crew-stage]")) {
    const r = el.getBoundingClientRect();
    if (el.crew && r.bottom > 0 && r.top < innerHeight) return el.crew;
  }
  return document.querySelector<HTMLElement & { crew?: StageHandle }>("[data-crew-stage]")?.crew;
};

export function mountTune() {
  if (mounted) return;
  mounted = true;
  readHash();
  const box = document.createElement("div");
  box.setAttribute("data-crew-tune", "");
  box.style.cssText =
    "position:fixed;right:12px;bottom:12px;z-index:1000;width:300px;max-height:70vh;overflow:auto;background:#fff;border:1px solid #1D2B45;border-radius:12px;padding:10px 12px;font:12px/1.4 ui-monospace,monospace;color:#1D2B45";
  const title = document.createElement("div");
  title.textContent = "Crew tuning";
  title.style.cssText = "font-weight:600;margin-bottom:6px";
  box.append(title);

  const buttons = document.createElement("div");
  buttons.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px";
  const btn = (label: string, fn: () => void) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.style.cssText = "font:inherit;padding:2px 6px;border:1px solid #CBD3DE;border-radius:6px;background:#F6F7F8;cursor:pointer";
    b.onclick = fn;
    buttons.append(b);
  };
  btn("poke", () => firstStage()?.debug.poke());
  btn("pet", () => firstStage()?.debug.pet());
  btn("tickle", () => firstStage()?.debug.tickle());
  btn("invite", () => firstStage()?.debug.invite());
  btn("startle", () => firstStage()?.debug.startle());
  btn("sleep", () => firstStage()?.debug.sleep());
  btn("wake", () => firstStage()?.debug.wake());
  btn("sent", () => crewBus.emit({ type: "sent" }));
  btn("remind", () => crewBus.emit({ type: "remind" }));
  btn("reminded", () => crewBus.emit({ type: "reminded" }));
  btn("forget visit", () => firstStage()?.debug.reset());
  btn("copy values", () => void navigator.clipboard?.writeText(JSON.stringify(Object.fromEntries(changed().map((s) => s.split(":"))), null, 2)));
  btn("defaults", () => {
    Object.assign(TUNE, TUNE_DEFAULTS);
    writeHash();
    box.querySelectorAll<HTMLInputElement>("input[data-k]").forEach((i) => {
      const k = i.dataset.k as TuneKey;
      i.value = String(TUNE[k]);
      i.nextSibling!.textContent = String(TUNE[k]);
    });
  });
  box.append(buttons);

  for (const k of Object.keys(RANGES) as TuneKey[]) {
    const [min, max, stepV] = RANGES[k]!;
    const row = document.createElement("label");
    row.style.cssText = "display:grid;grid-template-columns:96px 1fr 44px;gap:6px;align-items:center";
    const name = document.createElement("span");
    name.textContent = k;
    const input = document.createElement("input");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.step = String(stepV);
    input.value = String(TUNE[k]);
    input.dataset.k = k;
    const out = document.createElement("span");
    out.textContent = String(TUNE[k]);
    input.oninput = () => {
      (TUNE as Record<string, number>)[k] = +input.value;
      out.textContent = input.value;
      writeHash();
    };
    row.append(name, input, out);
    box.append(row);
  }
  document.body.append(box);
}
