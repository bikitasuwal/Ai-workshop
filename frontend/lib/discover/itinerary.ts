/**
 * lib/discover/itinerary.ts: turns an ordered list of stops into a day schedule.
 * Visit lengths are planning defaults (see Spot.visitMinutes) and travel times are estimates
 * (see estimateTravel); the UI labels both as such. Pure functions, safe on server and client.
 */

import { spotById, type Spot } from "./catalog";
import { estimateTravel, type LL } from "./geo";

export type PlanState = { stops: string[]; start: string; lunch: boolean };

export type ScheduleEntry =
  | { type: "stop"; spot: Spot; arrive: number; leave: number; travel?: { km: number; minutes: number } }
  | { type: "lunch"; near: Spot; at: number; minutes: number };

export const DEFAULT_START = "09:00";
export const LUNCH_MINUTES = 60;

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (Number.isFinite(h) ? h : 9) * 60 + (Number.isFinite(m) ? m : 0);
};
export const fmtClock = (min: number) => {
  const m = ((min % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  return `${String(h % 12 || 12)}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

export function buildSchedule(plan: PlanState, origin?: LL | null): ScheduleEntry[] {
  const spots = plan.stops.map(spotById).filter((s): s is Spot => !!s);
  const out: ScheduleEntry[] = [];
  let clock = toMinutes(plan.start);
  let prev: LL | null | undefined = origin;
  let lunchDone = !plan.lunch;

  spots.forEach((spot, i) => {
    // lunch goes between two stops, once the clock has reached noon
    if (!lunchDone && i > 0 && clock >= 12 * 60 - 30 && clock <= 14 * 60 + 30) {
      const near = spots[i - 1];
      out.push({ type: "lunch", near, at: clock, minutes: LUNCH_MINUTES });
      clock += LUNCH_MINUTES;
      lunchDone = true;
    }
    const travel = prev ? estimateTravel(prev, spot) : undefined;
    if (travel) clock += travel.minutes;
    const arrive = clock;
    clock += spot.visitMinutes;
    out.push({ type: "stop", spot, arrive, leave: clock, travel });
    prev = spot;
  });
  return out;
}

export const planToQuery = (p: PlanState) => `stops=${p.stops.join(",")}&start=${p.start}&lunch=${p.lunch ? 1 : 0}`;

export function planFromParams(sp: URLSearchParams): PlanState {
  const stops = (sp.get("stops") ?? "").split(",").filter((id) => !!spotById(id));
  return { stops, start: /^\d{2}:\d{2}$/.test(sp.get("start") ?? "") ? sp.get("start")! : DEFAULT_START, lunch: sp.get("lunch") !== "0" };
}
