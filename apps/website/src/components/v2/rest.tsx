"use client";

import type { CrewHandle, Placed as Member } from "@/components/crew3/stage";
import { ContactButton } from "@/components/site/contact-button";
import { FAQ } from "@/lib/copy";
import { Prop, Placed, type PropKind } from "./props";
import { CrewScene } from "./scene";
import { V2 } from "./copy";
import { DATA } from "./data";

const COUNTER: Member[] = [{ kind: "counter", x: 0, yaw: -16, pitch: 6 }];

export function Details() {
  return (
    <section aria-labelledby="details-title" className="py-[clamp(5rem,3rem+6vw,8rem)]">
      <div className="mx-auto max-w-[1120px] px-(--gutter)">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="details-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">{V2.details.h2}</h2>
            {V2.details.lead ? <p className="mt-4 text-[19px] leading-7 text-text-2">{V2.details.lead}</p> : null}
          </div>

        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:grid-rows-[auto_auto]">
          {V2.details.items.map((d, i) => (
            <li key={d.title} data-reveal className={`flex flex-col overflow-hidden rounded-[24px] bg-[#F5F7FA] ${i === 0 ? "lg:row-span-2" : i === 3 ? "lg:col-span-2" : ""}`}>
              {i === 0 ? (
                <div className="relative hidden flex-1 flex-col items-center justify-end pt-8 lg:flex" aria-hidden>
                  <Placed kind="hardhat" x="62%" y="8%" size={44} rotate={10} />
                  <Placed kind="sparkle" x="16%" y="18%" size={22} delay={80} />
                  <CrewScene members={COUNTER} size={160} label="" />
                  <div className="flex w-[200px] gap-1">{[0, 1, 2].map((k) => <span key={k} className="h-5 flex-1 rounded-t-md bg-[#E4E9F0] shadow-[inset_0_-4px_0_#CBD3DE]" />)}</div>
                </div>
              ) : null}
              <div className="flex h-52 items-center justify-center p-5">{[<LanguageFragment key="l" />, <PhotoFragment key="p" />, <PlanFragment key="o" />, <DayFragment key="d" />][i]}</div>
              <div className="flex flex-col gap-2 p-6 pt-0">
                <h3 className="font-display text-[20px] leading-[26px] font-medium">{d.title}</h3>
                <p className="text-[16px] leading-6 text-text-2">{d.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LanguageFragment() {
  return (
    <div className="w-[88%] rounded-2xl bg-surface p-4 shadow-[0_18px_40px_-26px_rgba(29,43,69,0.5)]">
      <p className="text-[15px] font-medium text-text">App language</p>
      <div className="mt-3 grid grid-cols-2 gap-1 rounded-full bg-[#EDF0F4] p-1 text-center text-[14px]">
        <span className="rounded-full py-1.5 text-text-2">English</span>
        <span className="rounded-full bg-[#1D2B45] py-1.5 font-medium text-on-action">Arabic</span>
      </div>
      <p className="mt-3 text-[13px] text-text-2">Each engineer picks their own.</p>
    </div>
  );
}
function PhotoFragment() {
  return (
    <div className="w-[88%] rounded-2xl bg-surface p-2 shadow-[0_18px_40px_-26px_rgba(29,43,69,0.5)]">
      <div className="relative">
        <svg viewBox="0 0 240 140" className="w-full rounded-xl" aria-hidden>
          <rect width="240" height="140" fill="#CFE3F5" />
          <circle cx="206" cy="30" r="14" fill="#F3B23E" />
          <rect y="112" width="240" height="28" fill="#E4E9F0" />
          {/* three slabs on four columns */}
          {[0, 1, 2].map((k) => <rect key={k} x="22" y={88 - k * 26} width="120" height="6" rx="1" fill="#8C97A8" />)}
          {[0, 1, 2].map((k) => [26, 62, 98, 132].map((x) => <rect key={`${k}-${x}`} x={x} y={94 - k * 26} width="6" height="20" fill="#B3BCC8" />))}
          <rect x="22" y="108" width="120" height="6" rx="1" fill="#8C97A8" />
          {/* tower crane */}
          <path d="M172 112V18M178 112V18M172 26l6 8M178 42l-6 8M172 58l6 8M178 74l-6 8M172 90l6 8" stroke="#F3B23E" strokeWidth="3" />
          <path d="M140 18h76M160 18l15-10 15 10" stroke="#F3B23E" strokeWidth="4" strokeLinejoin="round" fill="none" />
          <path d="M150 18v30" stroke="#1D2B45" strokeWidth="1.5" />
          <rect x="144" y="48" width="12" height="8" fill="#C45439" />
        </svg>
        <span className="absolute bottom-2 left-2 rounded-full bg-surface/95 px-2 py-0.5 font-mono text-[11px] text-text">Wed 2 Dec, 10:24</span>
      </div>
      <p className="px-1 pt-2 text-[13px] text-text-2">{DATA.site}</p>
    </div>
  );
}
function PlanFragment() {
  return (
    <div className="w-[88%] rounded-2xl bg-surface p-4 shadow-[0_18px_40px_-26px_rgba(29,43,69,0.5)]">
      <p className="text-[15px] font-medium text-text">Tomorrow&apos;s plan</p>
      <ul className="mt-2 flex flex-col gap-1.5 text-[14px] text-text-2">
        {["Pour slab, level 8", "Blockwork, level 7", "Crane check, 7:00"].map((t) => (
          <li key={t} className="flex items-center gap-2"><span className="size-1.5 shrink-0 rounded-full bg-[#2D6AA3]" />{t}</li>
        ))}
      </ul>
    </div>
  );
}
function DayFragment() {
  const days = ["Sa", "Su", "Mo", "Tu", "We", "Th", "Fr"];
  return (
    <div className="w-[85%] max-w-[300px] overflow-hidden rounded-2xl bg-surface p-4 shadow-[0_18px_40px_-26px_rgba(29,43,69,0.5)]">
      <p className="text-[15px] font-medium text-text">December 2026</p>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[12px] text-text-2">
        {days.map((d) => <span key={d}>{d}</span>)}
        {Array.from({ length: 3 }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: 18 }, (_, i) => {
          const fri = (i + 3) % 7 === 6, picked = i === 1;
          return <span key={i} className={`rounded-md py-1 tabular-nums ${picked ? "bg-[#1D2B45] text-on-action" : fri ? "text-[#6B7585]" : "text-text"}`}>{i + 1}</span>;
        })}
      </div>
    </div>
  );
}

const STEP_PROPS: PropKind[] = ["hardhat", "check", "clipboard"];
const STEP_CREW: Member[] = [
  { kind: "closer", x: 0, yaw: 14, pitch: 6 },
  { kind: "counter", x: 0, yaw: -12, pitch: 6, roll: 3 },
  { kind: "planner", x: 0, yaw: -10, pitch: 8, roll: -3 },
];
export function StartAndQuestions() {
  return (
    <section id="start" aria-labelledby="start-title" className="scroll-mt-20 py-[clamp(5rem,3rem+6vw,8rem)]">
      <div className="mx-auto max-w-[1120px] px-(--gutter)">
        <h2 id="start-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">{V2.start.h2}</h2>
        <ol data-reveal className="mt-12 grid gap-5 md:grid-cols-3">
          {V2.start.steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col gap-3 rounded-[24px] bg-[#F5F7FA] p-7">
              <span className="absolute top-6 right-7 font-mono text-[15px] text-text-2">{i + 1}</span>
              <div className="relative flex h-[170px] flex-col items-center justify-end" aria-hidden>
                <span className="absolute top-2 left-2"><Prop kind={STEP_PROPS[i]!} size={30} /></span>
                <CrewScene members={[STEP_CREW[i]!]} size={i === 2 ? 90 : 100} label="" />
                <div className="flex w-[140px] gap-1">{[0, 1].map((k) => <span key={k} className="h-4 flex-1 rounded-t-[4px] bg-[#E4E9F0] shadow-[inset_0_-4px_0_#CBD3DE]" />)}</div>
              </div>
              <h3 className="mt-3 font-display text-[20px] leading-[26px] font-medium">{s.title}</h3>
              <p className="text-[17px] leading-[26px] text-text-2">{s.text}</p>
            </li>
          ))}
        </ol>

        <div id="faq" className="mt-16 grid scroll-mt-20 gap-10 border-t border-[#EDF0F4] pt-12 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <h2 className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">Questions, answered.</h2>
            <p className="text-[17px] text-text-2">{FAQ.ask}</p>
            <ContactButton />
            <div className="mt-8 hidden flex-col items-center lg:flex" aria-hidden>
              <CrewScene members={[{ kind: "chaser", x: 0, yaw: 14, pitch: 4, expression: "focused" }]} size={120} label="" />
              <div className="flex w-[180px] gap-1">{[0, 1].map((k) => <span key={k} className="h-4 flex-1 rounded-t-[4px] bg-[#E4E9F0] shadow-[inset_0_-4px_0_#CBD3DE]" />)}</div>
            </div>
          </div>
          <div className="flex flex-col lg:col-span-8">
            {FAQ.items.map((f, i) => (
              <details key={f.q} open={i === 0} className="k-details group border-b border-[#EDF0F4]">
                <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 text-[19px] leading-7 font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-[24px] text-text-2 transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-[40rem] pb-6 text-[17px] leading-[26px] text-text-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Founders() {
  return (
    <section aria-labelledby="founders-title" className="border-t border-[#EDF0F4] bg-surface py-[clamp(3rem,2rem+3vw,5rem)]">
      <div className="mx-auto flex max-w-[800px] flex-col items-center px-(--gutter) text-center">
        <h2 id="founders-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">{V2.founders.h2}</h2>
        <p className="mt-5 text-[19px] leading-7 text-text-2">{V2.founders.body}</p>
        <ul className="mt-10 grid w-full max-w-[760px] gap-8 sm:grid-cols-2">
          {V2.founders.people.map((p) => (
            <li key={p.name} className="flex flex-col items-center gap-1 text-balance">
              <div className="flex h-[180px] flex-col items-center justify-end" aria-hidden><CrewScene members={[{ kind: p.kind as Member["kind"], x: 0, yaw: p.kind === "closer" ? 14 : -14, pitch: 6 }]} size={120} label="" /><div className="flex gap-1">{[0, 1].map((i) => <span key={i} className="h-4 w-14 rounded-t-[4px] bg-[#E4E9F0] shadow-[inset_0_-4px_0_#CBD3DE]" />)}</div></div>
              <span className="mt-2 text-[20px] leading-[26px] font-medium text-text">{p.name}</span>
              <span className="mx-auto max-w-[18rem] text-[16px] text-balance text-text-2">{p.role}. {p.line}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10"><ContactButton topic="Klarable Field" /></div>
      </div>
    </section>
  );
}

const FINALE: Member[] = [
  { kind: "chaser", x: -1.95, yaw: 18, pitch: 4, roll: 4 },
  { kind: "closer", x: -0.3, yaw: 12, pitch: 6 },
  { kind: "counter", x: 1.15, yaw: -16, pitch: 6, roll: 2 },
  { kind: "planner", x: 0, yaw: -8, pitch: 8, lintel: { left: "closer", right: "counter" } },
];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const cheer = async (c: CrewHandle) => {
  c.setExpression("all", "happy", 1100);
  for (const k of ["chaser", "closer", "counter"] as const) { c.hop(k, 0.16); await wait(90); }
};

export function Finale() {
  return (
    <section aria-labelledby="finale-title" className="overflow-x-clip bg-[#F7F9FC] pt-[clamp(5rem,3rem+6vw,8rem)]">
      <div className="mx-auto grid max-w-[1120px] items-end gap-10 px-(--gutter) lg:grid-cols-2">
        <div className="flex flex-col items-start gap-5 pb-16 lg:pb-28">
          <h2 id="finale-title" className="font-display text-[clamp(2.2rem,1.4rem+3vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.03em]">{V2.finale.h2}</h2>
          <p className="max-w-[28rem] text-[19px] leading-7 text-text-2">{V2.finale.lead}</p>
          <ContactButton topic="Klarable Field" />
        </div>
        <div className="relative flex flex-col items-center">
          <Placed kind="sun" x="70%" y="0%" size={80} delay={0} />
          <Placed kind="sparkle" x="12%" y="8%" size={30} delay={120} />
          <Placed kind="cone" x="2%" y="58%" size={36} rotate={-8} delay={180} />
          <Placed kind="sparkle" x="90%" y="48%" size={22} color="#7AB3E0" delay={240} />
          <div className="relative pt-20">
            <CrewScene members={FINALE} size={130} onEnter={cheer} label="The whole Klarable crew" />
          </div>
          <div className="flex w-full gap-1">
            {Array.from({ length: 9 }, (_, i) => <span key={i} className="h-8 flex-1 rounded-t-md bg-[#E4E9F0] shadow-[inset_0_-6px_0_#CBD3DE]" />)}
          </div>
        </div>
      </div>
    </section>
  );
}
