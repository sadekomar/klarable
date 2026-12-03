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
          <div className="flex flex-col items-center">
            <CrewScene members={COUNTER} size={64} label="Counter" />
            <div className="flex gap-1">{[0, 1].map((i) => <span key={i} className="h-4 w-12 rounded-t-[4px] bg-[#E4E9F0] shadow-[inset_0_-4px_0_#CBD3DE]" />)}</div>
          </div>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {V2.details.items.map((d, i) => (
            <li key={d.title} data-reveal className="flex flex-col overflow-hidden rounded-[24px] bg-[#F5F7FA]">
              <div className="flex h-56 items-center justify-center p-5">{[<LanguageFragment key="l" />, <PhotoFragment key="p" />, <OfflineFragment key="o" />, <DayFragment key="d" />][i]}</div>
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
      <svg viewBox="0 0 240 140" className="w-full rounded-xl" aria-hidden>
        <rect width="240" height="140" fill="#CFE6F8" />
        <rect y="100" width="240" height="40" fill="#E4E9F0" />
        <rect x="40" y="50" width="90" height="50" fill="#7AB3E0" />
        <rect x="46" y="34" width="78" height="16" fill="#1D2B45" opacity=".85" />
        <path d="M160 100V24h5v76M165 28h50" stroke="#1D2B45" strokeWidth="4" fill="none" />
      </svg>
      <p className="flex flex-wrap justify-between gap-x-2 px-1 pt-2 text-[13px] text-text-2"><span>{DATA.site}</span><span className="font-mono">Wed 2 Dec, 10:24</span></p>
    </div>
  );
}
function OfflineFragment() {
  return (
    <div className="w-[85%] rounded-2xl bg-surface p-4 shadow-[0_18px_40px_-26px_rgba(29,43,69,0.5)]">
      <p className="text-[15px] font-medium text-text">No signal on level 7</p>
      <p className="mt-1 text-[14px] text-text-2">Saved on this phone. It sends when you&apos;re back online.</p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EDF0F4]"><div className="h-full w-[62%] rounded-full bg-[#7AB3E0]" /></div>
    </div>
  );
}
function DayFragment() {
  const days = ["Sa", "Su", "Mo", "Tu", "We", "Th", "Fr"];
  return (
    <div className="w-[85%] rounded-2xl bg-surface p-4 shadow-[0_18px_40px_-26px_rgba(29,43,69,0.5)]">
      <p className="text-[15px] font-medium text-text">December 2026</p>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[12px] text-text-2">
        {days.map((d) => <span key={d}>{d}</span>)}
        {Array.from({ length: 3 }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: 18 }, (_, i) => {
          const fri = (i + 3) % 7 === 6, picked = i === 1;
          return <span key={i} className={`rounded-md py-1 tabular-nums ${picked ? "bg-[#1D2B45] text-on-action" : fri ? "text-[#8C95A3]" : "text-text"}`}>{i + 1}</span>;
        })}
      </div>
    </div>
  );
}

const STEP_PROPS: PropKind[] = ["hardhat", "check", "clipboard"];
export function StartAndQuestions() {
  return (
    <section id="faq" aria-labelledby="start-title" className="scroll-mt-20 py-[clamp(5rem,3rem+6vw,8rem)]">
      <div className="mx-auto max-w-[1120px] px-(--gutter)">
        <h2 id="start-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">{V2.start.h2}</h2>
        <ol data-reveal className="relative mt-12 grid gap-10 md:grid-cols-3">
          <span className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-[#EDF0F4] md:block" aria-hidden />
          {V2.start.steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col gap-3">
              <span className="k-pop relative grid size-14 place-items-center rounded-full bg-surface shadow-[inset_0_0_0_1px_#EDF0F4]" style={{ ["--d" as string]: `${i * 200}ms` }}>
                <Prop kind={STEP_PROPS[i]!} size={32} />
              </span>
              <h3 className="font-display text-[20px] leading-[26px] font-medium">{s.title}</h3>
              <p className="max-w-[20rem] text-[17px] leading-[26px] text-text-2">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-24 grid gap-10 border-t border-[#EDF0F4] pt-16 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-4">
            <h2 className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">Questions, answered.</h2>
            <p className="text-[17px] text-text-2">{FAQ.ask}</p>
            <ContactButton />
          </div>
          <div className="flex flex-col lg:col-span-8">
            {FAQ.items.map((f) => (
              <details key={f.q} className="group border-b border-[#EDF0F4]">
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
    <section aria-labelledby="founders-title" className="py-[clamp(4rem,2.5rem+5vw,7rem)]">
      <div className="mx-auto flex max-w-[800px] flex-col items-center px-(--gutter) text-center">
        <h2 id="founders-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">{V2.founders.h2}</h2>
        <p className="mt-5 text-[19px] leading-7 text-text-2">{V2.founders.body}</p>
        <ul className="mt-10 grid w-full max-w-[760px] gap-8 sm:grid-cols-2">
          {V2.founders.people.map((p) => (
            <li key={p.name} className="flex flex-col items-center gap-1 text-balance">
              <CrewScene members={[{ kind: p.kind as Member["kind"], x: 0, yaw: p.kind === "closer" ? 14 : -14, pitch: 6 }]} size={72} label="" />
              <span className="mt-2 text-[20px] leading-[26px] font-medium text-text">{p.name}</span>
              <span className="text-[16px] text-text-2">{p.role}. {p.line}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[15px] text-text-2">{V2.founders.place}</p>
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
    <section aria-labelledby="finale-title" className="overflow-hidden bg-[#F2F6FB] pt-[clamp(5rem,3rem+6vw,8rem)]">
      <div className="mx-auto grid max-w-[1120px] items-end gap-10 px-(--gutter) lg:grid-cols-2">
        <div className="flex flex-col items-start gap-5 pb-16 lg:pb-28">
          <h2 id="finale-title" className="font-display text-[clamp(2.2rem,1.4rem+3vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.03em]">{V2.finale.h2}</h2>
          <p className="max-w-[28rem] text-[19px] leading-7 text-text-2">{V2.finale.lead}</p>
          <ContactButton topic="Klarable Field" />
        </div>
        <div className="relative flex flex-col items-center">
          <Placed kind="sun" x="78%" y="0%" size={96} delay={0} />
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
