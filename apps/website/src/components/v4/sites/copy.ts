// The sites package's words, from COPY.md 7 and 8. Only lines that are true today: no bracket, no CONFIRM. The
// record ships with its lead and line 1 (COPY.md 8, collapse rule); lines 2 to 4 wait for their confirms.
import { hhmm, sampleDay } from "../foundation";

export const OWNER = {
  h2: "See which sites have sent today's report. Before anyone asks.",
  lead: "Klarable Field shows every site's daily report on one screen, and which sites have not sent yet.",
  body: "Open a site to read its report. If a site has not sent, press Remind. Klarable Field sends its site engineer one reminder.",
  hint: "Try it: press Remind.",
  sample: "Sample",
  sitesSent: (n: number) => `${n} of 5 sites sent`,
  sentRow: (at: number, people: number) => `Sent ${hhmm(at)} · ${people} people`,
  notSent: "Not sent yet",
  remind: "Remind",
  remindName: "Remind Clinic fit-out, Maadi",
  reminded: `Reminded ${hhmm(sampleDay.ownerAt)}`,
  timeJump: "22 minutes later",
  status1: "Reminder sent to Clinic fit-out, Maadi.",
  status2: `Clinic fit-out, Maadi sent its report at ${hhmm(sampleDay.clinicSentAt)}. 5 of 5 sites sent.`,
  reset: "Reset sample",
  cta: "See it with your own sites: book a 30-minute demo",
  planNote: "Sample company. Invented sites.",
} as const;

export const RECORD = {
  h2: "Every daily site report, kept by site and date.",
  lead: "When the consultant asks what happened on site on a day in March, you open that day's report: who was there, what ran, what stopped, and the photos, as written that evening.",
  line1: "Each report keeps the time it was sent.",
  wallLabel: "Tower B, sample project. One block per working day, one row per month.",
  hand: "Built one day at a time.",
  leader: (dateShort: string) => `Latest report, ${dateShort}, sent ${sampleDay.sentAt}`,
  wallAria:
    "Drawing of a wall for Tower B, a sample project: one block for each working day, one row for each month. The newest block, the latest report, is light blue.",
  sample: "Sample company and invented data.",
} as const;
