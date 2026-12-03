"use client";

import { useRef, useState } from "react";
import type { CrewHandle, Placed as Member } from "@/components/crew3/stage";
import { Dashboard, Laptop, OwnerScreen, PhoneFrame, type SiteRow } from "./mocks";
import { Prop } from "./props";
import { CrewScene } from "./scene";
import { SITES_BEFORE } from "./data";
import { V2 } from "./copy";

// "Before anyone asks." The owner's laptop and phone, with one thing to do: remind the late site. The Chaser
// (whose job is late sites) frets beside it; press Remind and he hops over, the row changes to "Reminder sent",
// then to "Sent", and he's happy. The laptop also has the week, added up. No crew on the data itself.
const CHASER: Member[] = [{ kind: "chaser", x: 0, yaw: 20, pitch: 4, roll: -5, expression: "worried" }];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function Owner() {
  const [rows, setRows] = useState<SiteRow[]>(SITES_BEFORE);
  const [tab, setTab] = useState<"today" | "week">("today");
  const [done, setDone] = useState(false);
  const crew = useRef<CrewHandle>(null);

  const remind = async () => {
    const c = crew.current;
    c?.setExpression("chaser", "determined");
    for (let i = 0; i < 3; i++) { c?.hop("chaser", 0.1); await wait(180); }
    setRows((r) => r.map((x) => (x.status === "late" ? { ...x, status: "reminded", at: "18:12" } : x)));
    await wait(1400);
    setRows((r) => r.map((x) => (x.status === "reminded" ? { ...x, status: "sent", at: "18:31", people: 9 } : x)));
    c?.setExpression("chaser", "neutral");
    c?.setExpression("chaser", "happy", 1200);
    c?.hop("chaser", 0.14);
    setDone(true);
  };
  const reset = () => { setRows(SITES_BEFORE); setDone(false); crew.current?.setExpression("chaser", "worried"); };

  return (
    <section id="owners" aria-labelledby="owners-title" className="scroll-mt-20 py-[clamp(5rem,3rem+6vw,8rem)]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-(--gutter) lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <h2 id="owners-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.08] font-medium tracking-[-0.02em]">{V2.owner.h2}</h2>
          <p className="max-w-[30rem] text-[19px] leading-7 text-text-2">{V2.owner.lead}</p>
          <ul className="mt-2 flex flex-col gap-3">
            {V2.owner.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[17px] text-text">
                <Prop kind="check" size={22} />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[16px] text-text-2">
            {done ? (
              <button type="button" onClick={reset} className="text-link underline underline-offset-4">{V2.owner.again}</button>
            ) : (
              V2.owner.tryIt
            )}
          </p>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative overflow-hidden rounded-[28px] bg-[#F5F7FA] px-6 pt-16 pb-6 sm:h-[600px] sm:px-10 sm:pb-0">
            <Laptop className="ml-[34%] hidden w-[96%] sm:block">
              <Dashboard rows={rows} tab={tab} onTab={setTab} />
            </Laptop>
            <div className="relative mx-auto w-[270px] sm:absolute sm:bottom-[-60px] sm:left-8 sm:mx-0 sm:w-[270px]">
              <PhoneFrame label="The owner's phone: which sites have sent today's report (sample data)">
                <OwnerScreen rows={rows} onRemind={remind} />
              </PhoneFrame>
            </div>
          </div>
          <div className="absolute -top-14 left-4 sm:-top-16 sm:left-10">
            <CrewScene members={CHASER} size={96} handle={crew} label="Chaser, who looks after late sites" />
          </div>
        </div>
      </div>
    </section>
  );
}
