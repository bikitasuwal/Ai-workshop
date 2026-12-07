/**
 * lib/discover/festivals.ts: festivals for the discovery pages, read from the project's own calendar
 * (lib/festivalCalendarData.ts). Dates are shown exactly as recorded there; we never compute or invent
 * one. Recurring festivals follow the lunar calendar, so every card carries a "confirm locally" note.
 */

import { FESTIVALS_DATA, type FestivalEvent } from "@/lib/festivalCalendarData";
import { spotById, type Spot } from "./catalog";

export type FestivalCard = {
  id: string;
  name: string;
  place: string;
  gregorian: string;
  bs: string;
  description: string;
  /** Nepali versions of name, place, BS date and description */
  ne: { name: string; place: string; bs: string; description: string };
  category: FestivalEvent["category"];
  image: string;
  href: string;
  /** the catalog spot the festival is tied to, used for the map and directions */
  spot: Spot | undefined;
  /** "upcoming"/"past" only when the recorded date is one parseable date; otherwise "recurring" */
  status: "upcoming" | "past" | "recurring" | "unknown";
  major: boolean;
};

const IMAGES: Record<FestivalEvent["category"], string> = {
  dhara: "/images/22-dhara/baisdhara-mela.jpg",
  ajima: "/images/pyatho-ajima/ritual-worship.jpg",
  ward16: "/images/culture/community.jpg",
  cultural: "/images/culture/festivals.jpg",
};

function statusOf(f: FestivalEvent, now?: Date): FestivalCard["status"] {
  if (!now) return "unknown"; // not yet known (server render): the card shows the recorded date only
  const d = new Date(f.gregorianDate);
  if (Number.isNaN(d.getTime()) || /\d\s*-\s*\d/.test(f.gregorianDate)) return "recurring";
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return d >= today ? "upcoming" : "past";
}

export function festivalCards(now?: Date): FestivalCard[] {
  return FESTIVALS_DATA.map((f) => ({
    id: f.id,
    name: f.name.en,
    place: f.placeName.en,
    gregorian: f.gregorianDate,
    bs: f.bsDate.en,
    description: f.description.en,
    ne: { name: f.name.ne, place: f.placeName.ne, bs: f.bsDate.ne, description: f.description.ne },
    category: f.category,
    image: IMAGES[f.category],
    href: f.link ? `${f.link}#festivals` : "/dhara#festivals",
    spot: spotById(f.category === "ajima" ? "ajima" : "dhara"),
    status: statusOf(f, now),
    major: f.isMajor,
  }));
}
