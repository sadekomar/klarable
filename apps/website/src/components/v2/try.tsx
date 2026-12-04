"use client";

import { useEffect, useRef, useState } from "react";
import type { CrewHandle, Placed as Member } from "@/components/crew3/stage";
import { ContactButton } from "@/components/site/contact-button";
import { PhoneFrame } from "./mocks";
import { CrewScene } from "./scene";
import { V2 } from "./copy";
import { DATA } from "./data";

// Try a report: four steps on a live phone. Counter hops for every person you add, Chaser frets at a delay
// (and relaxes at "None"), Planner nods at the photo, and Send fires the page's one celebration, from the
// button itself. Then the phone shows what the owner would see tonight, built from your answers.
const CREW: Member[] = [
  { kind: "counter", x: -0.95, yaw: 14, pitch: 6 },
  { kind: "chaser", x: 0.6, yaw: -10, pitch: 4 },
  { kind: "planner", x: 0, yaw: -6, pitch: 8, lintel: { left: "chaser", right: "chaser" } },
];
const SAMPLE = [8, 6, 7, 5]; // the sample crew, so Next works at once; change any number
const TRADES = ["Steel fixers", "Carpenters", "Masons", "Labourers"];
const DELAYS = ["Rain", "Wind", "Late delivery", "None"];
const PHOTOS = [
  { name: "Slab formwork", sky: "#CFE6F8", ground: "#E4E9F0", block: "#7AB3E0" },
  { name: "Blockwork, level 7", sky: "#FCE9C4", ground: "#E4E9F0", block: "#F3B23E" },
  { name: "Rebar delivery", sky: "#F6D5CB", ground: "#E4E9F0", block: "#C45439" },
];
const CHIP_COLORS = ["#2D6AA3", "#7AB3E0", "#F3B23E", "#C45439", "#1D2B45"];

export function Try() {
  const [step, setStep] = useState(0);
  const [counts, setCounts] = useState(SAMPLE);
  const [said, setSaid] = useState("");
  const [delay, setDelay] = useState<string | null>(null);
  const [photo, setPhoto] = useState<number | null>(null);
  const [ink, setInk] = useState(0);
  const [sent, setSent] = useState<string | null>(null);
  const [burst, setBurst] = useState(0);
  const crew = useRef<CrewHandle>(null);
  const total = counts.reduce((a, b) => a + b, 0);

  const add = (i: number, d: number) => {
    const n = Math.max(0, Math.min(40, counts[i]! + d));
    setCounts((c) => c.map((x, j) => (j === i ? n : x)));
    setSaid(`${TRADES[i]}: ${n}. ${total - counts[i]! + n} people.`);
    if (d > 0) crew.current?.hop("counter", 0.16);
  };
  const pickDelay = (d: string) => {
    setDelay(d);
    if (d === "None") crew.current?.setExpression("chaser", "pleased", 1200);
    else { crew.current?.setExpression("chaser", "worried", 2000); crew.current?.hop("chaser", 0.12); crew.current?.nudge("chaser", -0.08); setTimeout(() => crew.current?.nudge("chaser", 0), 700); }
  };
  const pickPhoto = (i: number) => { setPhoto(i); crew.current?.hop("planner", 0.14); crew.current?.setExpression("planner", "pleased", 900); };
  const send = () => {
    if (!canNext) { setHint(true); return; }
    setBurst((b) => b + 1);
    setTimeout(() => setBurst(0), 900);
    crew.current?.sent();
    // Let the chips leave the button before the screen swaps to the result. The time matches the phone's clock.
    setTimeout(() => setSent("17:43"), 380);
  };
  const reset = () => { moved.current = true; setStep(0); setCounts(SAMPLE); setDelay(null); setPhoto(null); setInk(0); setSent(null); };

  const canNext = [total > 0, delay !== null, photo !== null, ink > 40][step];
  const [hint, setHint] = useState(false);
  const title = useRef<HTMLParagraphElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => { setHint(false); if (moved.current) title.current?.focus({ preventScroll: true }); }, [step]);
  useEffect(() => { if (sent) { result.current?.focus({ preventScroll: true }); if (innerWidth < 1024) result.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); } }, [sent]);
  const next = () => { if (!canNext) { setHint(true); return; } moved.current = true; setStep((s) => s + 1); };
  const HINTS = ["Add at least one person.", "Pick a delay, or None.", "Pick a photo.", "Sign first, then send."];

  const done = (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="max-w-[22rem] text-[17px] text-text">{V2.try.done}</p>
      <ContactButton topic="Klarable Field" />
      <button type="button" onClick={reset} className="min-h-11 px-3 text-[15px] text-link underline underline-offset-4">{V2.try.again}</button>
    </div>
  );

  return (
    <section id="try" aria-labelledby="try-title" className="scroll-mt-20 overflow-x-clip bg-[#F7F9FC] py-[clamp(4rem,2.5rem+4vw,6rem)]">
      <p className="sr-only" aria-live="polite">{said}</p>
      <div className="mx-auto max-w-[1120px] px-(--gutter)">
        <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <h2 id="try-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em]">{V2.try.h2}</h2>
          <p className="mt-4 text-[19px] leading-7 text-text-2">{V2.try.lead}</p>
        </div>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_360px_1fr]">
          <ol className="hidden flex-col gap-4 lg:flex" aria-label="Steps">
            {V2.try.steps.map((s, i) => (
              <li key={s} className={`flex items-center gap-3 text-[17px] ${i === step && !sent ? "font-medium text-text" : i < step || sent ? "text-text" : "text-text-2"}`}>
                <span className={`grid size-7 place-items-center rounded-full text-[13px] ${i < step || sent ? "bg-[#2D6AA3] text-on-action" : i === step ? "bg-[#1D2B45] text-on-action" : "bg-surface text-text-2 shadow-[inset_0_0_0_1px_#E4E9F0]"}`}>{i < step || sent ? "✓" : i + 1}</span>
                {s}
              </li>
            ))}
          </ol>

          <div className="relative mx-auto w-full max-w-[360px]">
            <PhoneFrame interactive tall={false} time={sent ? "17:43" : "17:42"} label="A live demo of Klarable Field">
              {sent ? (
                <Result ref={result} counts={counts} delay={delay} photo={photo} at={sent} />
              ) : (
                <div className="flex min-h-0 flex-1 flex-col">
                  <div className="border-b border-[#EDF0F4] px-5 pt-2 pb-4">
                    <div className="flex justify-between text-[13px] text-[#556176]"><span>{DATA.site} · today</span><span className="font-mono">{step + 1} / 4</span></div>
                    <p ref={title} tabIndex={-1} className="mt-2 text-[22px] leading-7 font-semibold text-[#1D2B45] outline-none">{V2.try.steps[step]}</p>
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-3">
                    {step === 0 && TRADES.map((t, i) => (
                      <div key={t} className="flex items-center justify-between border-b border-[#EDF0F4] py-3.5">
                        <span className="text-[16px] font-medium text-[#1D2B45]">{t}</span>
                        <span className="flex items-center gap-2">
                          <button type="button" aria-label={`One fewer ${t}`} onClick={() => add(i, -1)} className="k-press grid size-11 place-items-center rounded-full border border-[#D8DDE5] text-[20px] text-[#1D2B45]">−</button>
                          <span className="w-7 text-center text-[18px] font-semibold tabular-nums">{counts[i]}</span>
                          <button type="button" aria-label={`One more ${t}`} onClick={() => add(i, 1)} className="k-press grid size-11 place-items-center rounded-full bg-[#1D2B45] text-[20px] text-on-action">+</button>
                        </span>
                      </div>
                    ))}
                    {step === 1 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {DELAYS.map((d) => (
                          <button key={d} type="button" aria-pressed={delay === d} onClick={() => pickDelay(d)} className={`k-press rounded-full px-4 py-3 text-[16px] font-medium ${delay === d ? "bg-[#1D2B45] text-on-action" : "bg-surface text-[#1D2B45] shadow-[inset_0_0_0_1px_#D8DDE5]"}`}>{d}</button>
                        ))}
                      </div>
                    )}
                    {step === 2 && (
                      <div className="grid grid-cols-1 gap-3 pt-1">
                        {PHOTOS.map((p, i) => (
                          <button key={p.name} type="button" aria-pressed={photo === i} onClick={() => pickPhoto(i)} className={`k-press flex items-center gap-3 rounded-2xl p-2 text-left ${photo === i ? "bg-[#EEF3FA] shadow-[inset_0_0_0_2px_#1D2B45]" : "bg-surface shadow-[inset_0_0_0_1px_#E4E9F0]"}`}>
                            <SitePhoto {...p} />
                            <span className="text-[15px] font-medium text-[#1D2B45]">{p.name}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {step === 3 && <SignPad onInk={setInk} />}
                  </div>
                  <p className={`min-h-5 px-5 pt-2 text-[13px] ${hint ? "text-[#B4462E]" : "text-[#556176]"}`} aria-live="polite">{!canNext ? HINTS[step] : ""}</p>
                  <div className="flex items-center justify-between gap-3 px-5 pt-1 pb-6">
                    <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} className={`-ml-3 min-h-11 min-w-11 px-3 text-[15px] text-[#556176] ${step === 0 ? "invisible" : ""}`}>Back</button>
                    {step < 3 ? (
                      <button type="button" aria-disabled={!canNext} onClick={next} className="k-press rounded-full bg-[#1D2B45] px-6 py-3 text-[15px] font-medium text-on-action aria-disabled:bg-[#C9D1DD] aria-disabled:text-[#1D2B45]">Next</button>
                    ) : (
                      <button type="button" aria-disabled={!canNext} onClick={send} className="k-press rounded-full bg-[#1D2B45] px-6 py-3 text-[15px] font-medium text-on-action aria-disabled:bg-[#C9D1DD] aria-disabled:text-[#1D2B45]">Send report</button>
                    )}
                  </div>
                </div>
              )}
            </PhoneFrame>
            <span className="pointer-events-none absolute right-[22%] bottom-[8%]">{burst > 0 ? <Burst key={burst} on /> : null}</span>
          </div>

          <div className="order-first flex flex-col items-center gap-6 lg:order-none">
            <div className="-mb-4 flex flex-col items-center lg:mb-0">
              <CrewScene members={CREW} size={110} handle={crew} label="Counter, Chaser and Planner, reacting to your report" className="origin-bottom scale-[0.7] lg:scale-100" />
              <div className="flex w-[260px] gap-1">{Array.from({ length: 5 }, (_, i) => <span key={i} className="h-5 flex-1 rounded-t-md bg-[#E4E9F0] shadow-[inset_0_-4px_0_#CBD3DE]" />)}</div>
            </div>
            <div className="hidden min-h-[150px] lg:block">{sent ? done : null}</div>
          </div>
          <div className="lg:hidden">{sent ? done : null}</div>
        </div>
      </div>
    </section>
  );
}

function SitePhoto({ sky, ground, block }: { sky: string; ground: string; block: string }) {
  return (
    <svg viewBox="0 0 96 64" className="h-14 w-20 shrink-0 rounded-xl" aria-hidden>
      <rect width="96" height="64" fill={sky} />
      <rect y="44" width="96" height="20" fill={ground} />
      <rect x="18" y="20" width="36" height="24" fill={block} />
      <rect x="22" y="12" width="28" height="8" fill="#1D2B45" opacity=".85" />
      <path d="M60 44V10h3v34M63 12h22" stroke="#1D2B45" strokeWidth="2.4" fill="none" />
      <circle cx="84" cy="12" r="5" fill="#F3B23E" />
    </svg>
  );
}

function SignPad({ onInk }: { onInk: (n: number) => void }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const len = useRef(0);
  const ctx = useRef<CanvasRenderingContext2D | null>(null);
  const clear = () => {
    const c = cv.current, g = ctx.current;
    if (!c || !g) return;
    g.clearRect(0, 0, c.width, c.height);
    len.current = 0; onInk(0);
  };
  const signForMe = () => {
    const c = cv.current, g = ctx.current;
    if (!c || !g) return;
    const w = c.getBoundingClientRect().width, h = 160;
    const pts = Array.from({ length: 60 }, (_, i) => { const t = i / 59; return [w * (0.15 + 0.7 * t), h * (0.55 - 0.18 * Math.sin(t * 9) * (1 - t * 0.4))] as [number, number]; });
    let i = 1;
    const tick = () => {
      for (let k = 0; k < 3 && i < pts.length; k++, i++) { g.beginPath(); g.moveTo(...pts[i - 1]!); g.lineTo(...pts[i]!); g.stroke(); }
      if (i < pts.length) requestAnimationFrame(tick);
      else { len.current = Math.max(len.current, 100); onInk(len.current); }
    };
    requestAnimationFrame(tick);
  };
  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.width = r.width * 2; c.height = r.height * 2;
    const g = c.getContext("2d")!;
    ctx.current = g; g.scale(2, 2); g.lineWidth = 2.6; g.lineCap = "round"; g.strokeStyle = "#1D2B45";
    let last: [number, number] | null = null;
    const pos = (e: PointerEvent): [number, number] => { const b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    const down = (e: PointerEvent) => { c.setPointerCapture(e.pointerId); last = pos(e); };
    const move = (e: PointerEvent) => {
      if (!last) return;
      const p = pos(e);
      g.beginPath(); g.moveTo(...last); g.lineTo(...p); g.stroke();
      len.current += Math.hypot(p[0] - last[0], p[1] - last[1]);
      onInk(len.current);
      last = p;
    };
    const up = () => { last = null; };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    return () => { c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up); };
  }, [onInk]);
  return (
    <div className="pt-2">
      <canvas ref={cv} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && signForMe()} className="h-40 w-full touch-none rounded-2xl bg-surface shadow-[inset_0_0_0_1px_#D8DDE5]" aria-label="Signature pad. Press Enter to sign for you." />
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className="text-[13px] text-[#556176]">Sign with your finger.</p>
        <span className="-mr-2 flex">
          <button type="button" onClick={clear} className="min-h-11 px-2 text-[14px] text-[#556176]">Clear</button>
          <button type="button" onClick={signForMe} className="min-h-11 px-2 text-[14px] text-[#1D2B45] underline underline-offset-4">Sign for me</button>
        </span>
      </div>
    </div>
  );
}

function Burst({ on }: { on: boolean }) {
  if (!on) return null;
  return (
    <span className="pointer-events-none absolute top-1/2 left-1/2" aria-hidden>
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2 - Math.PI / 2;
        const d = 90 + (i % 3) * 30;
        return <span key={i} className="k-chip" style={{ background: CHIP_COLORS[i % CHIP_COLORS.length], ["--x" as string]: `${Math.cos(a) * d}px`, ["--y" as string]: `${Math.sin(a) * d - 40}px`, ["--rot" as string]: `${(i % 2 ? 1 : -1) * 240}deg` }} />;
      })}
    </span>
  );
}

function Result({ counts, delay, photo, at, ref }: { counts: number[]; delay: string | null; photo: number | null; at: string; ref?: React.Ref<HTMLDivElement> }) {
  const total = counts.reduce((a, b) => a + b, 0);
  const p = photo === null ? null : PHOTOS[photo]!;
  return (
    <div ref={ref} tabIndex={-1} className="k-fade-up flex flex-1 flex-col outline-none">
      <div className="border-b border-[#EDF0F4] px-5 pt-2 pb-4">
        <p className="text-[13px] text-[#556176]">What the owner sees tonight</p>
        <p className="mt-2 text-[22px] leading-7 font-semibold text-[#1D2B45]">{DATA.site}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#ECF8F0] px-2.5 py-1 text-[13px] font-medium text-[#15803D]">✓ Sent <span className="font-mono">{at}</span></span>
      </div>
      <ul className="flex flex-col px-5">
        <li className="flex justify-between border-b border-[#EDF0F4] py-3 text-[15px]"><span className="text-[#556176]">People on site</span><span className="font-medium tabular-nums text-[#1D2B45]">{total}</span></li>
        {TRADES.map((t, i) => counts[i] ? <li key={t} className="flex justify-between border-b border-[#EDF0F4] py-2 pl-3 text-[14px]"><span className="text-[#556176]">{t}</span><span className="tabular-nums text-[#1D2B45]">{counts[i]}</span></li> : null)}
        <li className="flex justify-between border-b border-[#EDF0F4] py-3 text-[15px]"><span className="text-[#556176]">Delays</span><span className="font-medium text-[#1D2B45]">{delay === "None" || !delay ? "None" : `${delay}, open`}</span></li>
      </ul>
      {p ? <div className="flex items-center gap-3 px-5 pt-4"><SitePhoto {...p} /><span className="text-[14px] text-[#556176]">{p.name}</span></div> : null}
      <p className="mt-auto px-5 pb-5 text-[12px] text-[#5F6B7E]">Your answers, nothing stored.</p>
    </div>
  );
}
