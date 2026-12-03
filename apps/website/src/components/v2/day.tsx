"use client";

import type { Placed as Member } from "@/components/crew3/stage";
import type { CrewHandle } from "@/components/crew3/stage";
import { DelaysScreen, PeopleScreen, PhoneFrame, SignScreen } from "./mocks";
import { Placed, type PropKind } from "./props";
import { CrewScene } from "./scene";
import { V2 } from "./copy";

// One day on Tower B: three moments, three cards. The screens stay still; the crew member in each card acts
// out the moment once as it comes into view (Counter counts, Chaser frets about the wind, Planner signs off).
const COUNTER: Member[] = [{ kind: "counter", x: 0, yaw: -14, pitch: 6, roll: -4 }];
const CHASER: Member[] = [{ kind: "chaser", x: 0, yaw: 16, pitch: 4, roll: 3 }];
const PLANNER: Member[] = [{ kind: "planner", x: 0, yaw: -10, pitch: 8, roll: 4 }];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const SCENES: { crew: Member[]; size: number; screen: React.ReactNode; props: [PropKind, string, string, number, number, string?][]; act: (c: CrewHandle) => void }[] = [
  {
    crew: COUNTER, size: 150, screen: <PeopleScreen />,
    props: [["hardhat", "8%", "14%", 54, -12], ["hardhat", "43%", "1%", 60, 6], ["sparkle", "62%", "14%", 24, 0], ["dot", "4%", "48%", 14, 0, "#7AB3E0"]],
    act: async (c) => {
      c.setExpression("counter", "surprised", 1300);
      for (let i = 0; i < 3; i++) { c.hop("counter", 0.22); await wait(520); }
      c.setExpression("counter", "pleased", 1200);
    },
  },
  {
    crew: CHASER, size: 140, screen: <DelaysScreen />,
    props: [["cone", "6%", "12%", 40, -10], ["cone", "78%", "36%", 30, 8], ["dot", "70%", "8%", 16, 0, "#F3B23E"], ["sparkle", "10%", "56%", 20, 0, "#7AB3E0"]],
    act: async (c) => {
      c.setExpression("chaser", "worried");
      c.nudge("chaser", 0.15);
      for (let i = 0; i < 2; i++) { c.hop("chaser", 0.18); await wait(420); }
      c.nudge("chaser", 0);
    },
  },
  {
    crew: PLANNER, size: 130, screen: <SignScreen sent />,
    props: [["clipboard", "30%", "50%", 48, -14], ["plane", "60%", "30%", 46, -6], ["check", "82%", "56%", 28, 0], ["sparkle", "8%", "58%", 22, 0]],
    act: async (c) => {
      c.hop("planner", 0.3);
      c.setExpression("planner", "happy", 1600);
      await wait(500);
      c.hop("planner", 0.18);
    },
  },
];

export function Day() {
  return (
    <section id="day" aria-labelledby="day-title" className="scroll-mt-20 py-[clamp(4rem,2.5rem+5vw,7rem)]">
      <div className="mx-auto max-w-[1120px] px-(--gutter)">
        <div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
          <h2 id="day-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em]">{V2.day.h2}</h2>
          <p className="mt-4 max-w-[34rem] text-[19px] leading-7 text-text-2">{V2.day.lead}</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-2 gap-y-1 text-[15px] font-medium text-text-2" aria-label="The nine parts of a daily report">
            {V2.day.chips.map((c) => (
              <li key={c} className="after:ml-2 after:text-[#B3BCC8] after:content-['·'] last:after:content-none">{c}</li>
            ))}
          </ul>
        </div>

        <ol className="mt-14 grid gap-6 lg:grid-cols-3">
          {SCENES.map((sc, i) => {
            const t = V2.day.scenes[i]!;
            return (
              <li key={t.time} data-reveal className="relative flex h-[560px] flex-col overflow-hidden rounded-[24px] bg-[#F5F7FA] lg:h-[640px]">
                <div className="relative h-[200px] shrink-0" aria-hidden>
                  {sc.props.map(([k, x, y, size, r, color], j) => <Placed key={j} kind={k} x={x} y={y} size={Math.round(size * 0.9)} rotate={r} color={color} delay={j * 60} />)}
                  <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
                    <CrewScene members={sc.crew} size={Math.round(sc.size * 0.8)} onEnter={(c) => setTimeout(() => sc.act(c), i * 1100)} />
                    <div className="flex w-[150px] gap-1">{[0, 1, 2].map((k) => <span key={k} className="h-4 flex-1 rounded-t-[4px] bg-[#E4E9F0] shadow-[inset_0_-4px_0_#CBD3DE]" />)}</div>
                  </div>
                  <time className="absolute top-5 right-6 z-10 rounded-full bg-[#F5F7FA] px-2 py-1 font-mono text-[15px] leading-none font-medium text-text-2">{t.time}</time>
                </div>
                <div className="relative z-10 flex flex-col gap-2 px-7 pt-4">
                  <h3 className="font-display text-[22px] leading-7 font-medium tracking-[-0.01em]">{t.title}</h3>
                  <p className="text-[16px] leading-6 text-text-2">{t.text}</p>
                </div>
                <div className="mt-6 flex justify-center">
                  <PhoneFrame className="w-[260px]" time={t.time} label={`Klarable Field: ${t.title} (sample data)`}>
                    {sc.screen}
                  </PhoneFrame>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#F5F7FA] to-transparent" aria-hidden />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
