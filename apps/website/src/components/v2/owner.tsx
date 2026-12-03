"use client";

import { useRef, useState } from "react";
import type { CrewHandle, Placed as Member } from "@/components/crew3/stage";
import { ContactButton } from "@/components/site/contact-button";
import { Dashboard, Laptop, OwnerScreen, PhoneFrame, type SiteRow } from "./mocks";
import { Prop } from "./props";
import { CrewScene } from "./scene";
import { SITES_BEFORE } from "./data";
import { V2 } from "./copy";

// "Before anyone asks." The owner's laptop and phone, with one thing to do: remind the late site (it's at the
// top, because late sites come first). The Chaser, whose job is late sites, frets beside it; press Remind and he
// travels over in three hops, the row changes to "Reminded", then to sent, and he's happy.
const CHASER: Member[] = [{ kind: "chaser", x: 0, yaw: 20, pitch: 4, roll: -5, expression: "worried" }];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function Owner() {
  const [rows, setRows] = useState<SiteRow[]>(SITES_BEFORE);
  const [tab, setTab] = useState<"today" | "week">("today");
  const [done, setDone] = useState(false);
  const [said, setSaid] = useState("");
  const crew = useRef<CrewHandle>(null);
  const busy = useRef(false);
  const again = useRef<HTMLButtonElement>(null);

  const remind = async () => {
    if (busy.current) return;
    busy.current = true;
    const c = crew.current;
    c?.setExpression("chaser", "determined");
    c?.nudge("chaser", 0.3);
    for (let i = 0; i < 3; i++) { c?.hop("chaser", 0.16); await wait(340); }
    setRows((r) => r.map((x) => (x.status === "late" ? { ...x, status: "reminded", at: "18:12" } : x)));
    setSaid("Reminder sent to Clinic fit-out, Maadi.");
    await wait(1400);
    setRows((r) => r.map((x) => (x.status === "reminded" ? { ...x, status: "sent", at: "18:31", people: 9 } : x)));
    setSaid("Clinic fit-out, Maadi sent its report at 18:31.");
    c?.nudge("chaser", 0);
    c?.setExpression("chaser", "neutral");
    c?.setExpression("chaser", "happy", 1400);
    c?.hop("chaser", 0.22);
    setDone(true);
    busy.current = false;
    setTimeout(() => again.current?.focus(), 50);
  };
  const reset = () => { setRows(SITES_BEFORE); setDone(false); setSaid(""); crew.current?.setExpression("chaser", "worried"); };

  return (
    <section id="owners" aria-labelledby="owners-title" className="scroll-mt-20 py-[clamp(4rem,2.5rem+5vw,7rem)]">
      <div className="mx-auto grid max-w-[1120px] items-center gap-14 px-(--gutter) lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <h2 id="owners-title" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">{V2.owner.h2}</h2>
          <p className="max-w-[30rem] text-[17px] leading-[26px] text-text-2 sm:text-[19px] sm:leading-7">{V2.owner.lead}</p>
          <ul className="mt-1 flex flex-col gap-3">
            {V2.owner.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[17px] text-text">
                <Prop kind="check" size={22} />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <ContactButton topic="Klarable Field" />
            {done ? (
              <button ref={again} type="button" onClick={reset} className="min-h-11 text-[16px] text-link underline underline-offset-4">{V2.owner.again}</button>
            ) : null}
          </div>
          {!done ? <p className="text-[16px] text-text-2">{V2.owner.tryIt}</p> : null}
          <p className="sr-only" aria-live="polite">{said}</p>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative overflow-clip rounded-[28px] bg-[#F5F7FA] px-6 pt-16 pb-6 sm:h-[560px] sm:px-8 sm:pb-0">
            <Laptop className="ml-[30%] hidden w-[70%] sm:block">
              <Dashboard rows={rows} tab={tab} onTab={setTab} />
            </Laptop>
            <div className="relative z-10 mx-auto w-[270px] sm:absolute sm:top-24 sm:left-8 sm:mx-0 sm:w-[260px]">
              <PhoneFrame interactive label="The owner's phone: which sites have sent today's report (sample data)">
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
