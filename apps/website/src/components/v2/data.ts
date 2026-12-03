// One sample dataset for the whole page (data-rules.md): invented private sites in Egypt, Wednesday 2 December
// 2026 (a working day; the Egyptian week runs Saturday to Thursday, Friday is the weekend).
import type { SiteRow } from "./mocks";

export const DATA = {
  site: "Tower B, New Cairo",
  day: "Wed 2 Dec 2026",
  dayShort: "Wed 2 Dec",
  number: "KLR-TB-1202",
  engineer: "Eng. Hany",
  manager: "Eng. Karim",
  sentAt: "17:42",
  total: 26,
  people: [
    { trade: "Steel fixers", who: "Subcontractor: rebar", count: 8 },
    { trade: "Carpenters", who: "Formwork", count: 6 },
    { trade: "Masons", who: "Blockwork, level 7", count: 7 },
    { trade: "Labourers", who: "General", count: 5 },
  ],
  delays: [
    { what: "Wind stopped the tower crane", detail: "3 hours, 11:00 to 14:00. Slab work waited.", open: true },
    { what: "Rebar delivery late", detail: "Arrived 13:20, planned for 9:00.", open: false },
  ],
  summary: [
    ["People on site", "26"],
    ["Equipment", "2"],
    ["Work done", "4 activities"],
    ["Deliveries", "2"],
    ["Delays", "1 open"],
    ["Photos", "11"],
  ] as [string, string][],
  week: [
    { day: "Sat", people: 24 },
    { day: "Sun", people: 27 },
    { day: "Mon", people: 25 },
    { day: "Tue", people: 28 },
    { day: "Wed", people: 26 },
    { day: "Thu", people: null as number | null },
    { day: "Fri", people: null as number | null },
  ],
  weekLine: "Tower B so far this week: 130 person-days, 1 open delay, 6 deliveries. Thursday not reported yet; Friday is off.",
};

export const SITES_BEFORE: SiteRow[] = [
  { site: "Clinic fit-out, Maadi", status: "late" },
  { site: "Tower B, New Cairo", status: "sent", at: "17:42", people: 26, open: 1 },
  { site: "Office block, Obour", status: "sent", at: "17:30", people: 22 },
  { site: "Warehouse 3, Sokhna", status: "sent", at: "17:15", people: 19 },
  { site: "Villa 12, Sheikh Zayed", status: "sent", at: "16:58", people: 14 },
];
