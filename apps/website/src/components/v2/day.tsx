"use client";

import type { Placed as Member } from "@/components/crew3/stage";
import type { CrewHandle } from "@/components/crew3/stage";
import { DelaysScreen, PeopleScreen, PhoneFrame, SignScreen } from "./mocks";
import { Placed, type PropKind } from "./props";
import { CrewScene } from "./scene";
import { V2 } from "./copy";

// One day on Tower B: three moments, three cards. The screens stay still; the crew member in each card acts
// out the moment once as it comes into view (Counter counts, Chaser frets about the wind, Planner signs off).
const COUNTER: Member[] = [{ kind: "counter", x: 0, yaw: -14, pitch: 6 }];
const CHASER: Member[] = [{ kind: "chaser", x: 0, yaw: 16, pitch: 4, roll: 3 }];
const PLANNER: Member[] = [{ kind: "planner", x: 0, yaw: -10, pitch: 8 }];

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const SCENES: { crew: Member[]; size: number; screen: React.ReactNode; props: [PropKind, string, string, number, number, string?][]; act: (c: CrewHandle) => void }[] = [
  {
    crew: COUNTER, size: 150, screen: <PeopleScreen />,
    props: [["hardhat", "8%", "8%", 54, -12], ["hardhat", "72%", "20%", 40, 10], ["sparkle", "80%", "4%", 24, 0], ["dot", "4%", "48%", 14, 0, "#7AB3E0"]],
    act: async (c) => {
      c.setExpression("counter", "surprised", 1300);
      for (let i = 0; i < 3; i++) { c.hop("counter", 0.12); await wait(420); }
      c.setExpression("counter", "pleased", 1200);
    },
  },
  {
    crew: CHASER, size: 140, screen: <DelaysScreen />,
    props: [["cone", "6%", "12%", 40, -10], ["cone", "78%", "26%", 30, 8], ["dot", "84%", "6%", 16, 0, "#F3B23E"], ["sparkle", "10%", "56%", 20, 0, "#7AB3E0"]],
    act: async (c) => {
      c.setExpression("chaser", "worried");
      for (let i = 0; i < 2; i++) { c.hop("chaser", 0.08); await wait(300); }
    },
  },
  {
    crew: PLANNER, size: 130, screen: <SignScreen sent />,
    props: [["clipboard", "6%", "6%", 40, -8], ["plane", "74%", "12%", 46, -6], ["check", "82%", "50%", 28, 0], ["sparkle", "8%", "58%", 22, 0]],
    act: async (c) => {
      c.hop("planner", 0.14);
      c.setExpression("planner", "happy", 1600);
    },
  },
];

export function Day() {
  return (
    <section id="day" aria-labelledby="day-title" className="scroll-mt-20 py-[clamp(5rem,3rem+6vw,8rem)]">
      <div className="mx-auto max-w-[1120px] px-(--gutter)">
        <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <h2 id="day-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.08] font-medium tracking-[-0.02em]">{V2.day.h2}</h2>
          <p className="mt-4 max-w-[34rem] text-[19px] leading-7 text-text-2">{V2.day.lead}</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-2" aria-label="The nine parts of a daily report">
            {V2.day.chips.map((c) => (
              <li key={c} className="rounded-full bg-surface px-4 py-2 text-[15px] font-medium text-text shadow-[inset_0_0_0_1px_#E4E9F0]">{c}</li>
            ))}
          </ul>
        </div>

        <ol className="mt-14 flex flex-col gap-6">
          {SCENES.map((s, i) => {
            const t = V2.day.scenes[i]!;
            const flip = i === 1;
            return (
              <li key={t.time} data-reveal className="grid min-h-[520px] overflow-hidden rounded-[28px] bg-[#F5F7FA] lg:h-[560px] lg:grid-cols-[1fr_320px_1fr]">
                <div className={`flex flex-col justify-center gap-3 p-8 lg:p-12 ${flip ? "lg:order-3" : ""}`}>
                  <time className="font-mono text-[clamp(2.4rem,1.6rem+2.6vw,3.5rem)] leading-none font-medium text-text">{t.time}</time>
                  <h3 className="mt-3 font-display text-[24px] leading-[30px] font-medium tracking-[-0.01em]">{t.title}</h3>
                  <p className="max-w-[22rem] text-[17px] leading-[26px] text-text-2">{t.text}</p>
                </div>
                <div className="flex items-start justify-center px-8 pt-8 lg:order-2 lg:px-0 lg:pt-12">
                  <PhoneFrame className="w-full max-w-[300px] translate-y-0 lg:max-w-none" label={`Klarable Field: ${t.title} (sample data)`}>
                    {s.screen}
                  </PhoneFrame>
                </div>
                <div className={`relative flex items-end justify-center ${flip ? "lg:order-1" : "lg:order-3"}`}>
                  <div className="relative h-[320px] w-full max-w-[300px] lg:h-[420px]">
                    {s.props.map(([k, x, y, size, r, color], j) => <Placed key={j} kind={k} x={x} y={y} size={size} rotate={r} color={color} delay={j * 60} />)}
                    <div className="absolute inset-x-0 bottom-10 flex flex-col items-center lg:bottom-14">
                      <CrewScene members={s.crew} size={s.size} onEnter={s.act} />
                      <div className="flex w-[70%] gap-1">
                        {[0, 1].map((k) => <span key={k} className="h-6 flex-1 rounded-md bg-[#E4E9F0] shadow-[inset_0_-5px_0_#CBD3DE]" />)}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
