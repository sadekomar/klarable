"use client";

import { useSyncExternalStore } from "react";
import { START, reportStore, type Report } from "./report";

/** The shared sample report, live. Server snapshot: START (Try it's first paint). */
export function useReport(): Report {
  return useSyncExternalStore(reportStore.subscribe, reportStore.get, () => START);
}
