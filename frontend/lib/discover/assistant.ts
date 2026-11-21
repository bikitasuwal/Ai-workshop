/**
 * lib/discover/assistant.ts: the travel assistant's brain (server side).
 *
 * Two engines behind one reply shape:
 *  - Gemini (when GEMINI_API_KEY is set): gets the catalog, the festival list and the rules below, and
 *    must answer with ids from those lists. Every id is re-checked here, so a made-up place cannot reach the UI.
 *  - Guide (no key, or Gemini failed): a small intent matcher over the same catalog. Plainer wording,
 *    same cards, maps and itineraries.
 *
 * Rules for both: no live ratings, opening hours, prices or festival dates beyond what the catalog and the
 * project's festival calendar record; restaurants are never named (they come from Google Places or a Maps search).
 */

import { FOOD_GUIDE, SPOTS, BASE, spotById, type Spot } from "./catalog";
import { festivalCards, type FestivalCard } from "./festivals";
import { formatKm, haversineKm, orderByNearest, type LL } from "./geo";

export type ChatTurn = { role: "user" | "assistant"; content: string };
export type AssistantRequest = { messages: ChatTurn[]; location?: LL | null; context?: { spotIds?: string[] } };

export type AssistantReply = {
  answer: string;
  spotIds: string[];
  festivalIds: string[];
  /** ordered spot ids for a one-day plan */
  itinerary?: { title: string; stopIds: string[] };
  /** show food and stay options near this spot (or near the user when "me") */
  foodNear?: string | "me";
  followUps: string[];
  mode: "ai" | "guide";
};

const valid = (ids: unknown): string[] =>
  Array.isArray(ids) ? ids.filter((i): i is string => typeof i === "string" && !!spotById(i)) : [];

const origin = (loc?: LL | null): LL => loc ?? BASE;
const byDistance = (from: LL, spots: Spot[]) => [...spots].sort((a, b) => haversineKm(from, a) - haversineKm(from, b));

/** Spots whose name (or a distinctive word of it) appears in the text. */
function mentioned(text: string): Spot[] {
  const t = text.toLowerCase();
  const alias: Record<string, string[]> = {
    dhara: ["22 dhara", "baisdhara", "bais dhara", "balaju water", "22 spouts"],
    ajima: ["pyatho", "ajima", "shitala"],
    swayambhunath: ["swayambhu", "monkey temple"],
    "kathmandu-durbar": ["kathmandu durbar", "basantapur", "hanuman dhoka"],
    pashupatinath: ["pashupati"],
    boudhanath: ["boudha", "bouddha"],
    "patan-durbar": ["patan", "lalitpur"],
    "bhaktapur-durbar": ["bhaktapur"],
    "changu-narayan": ["changu"],
    budhanilkantha: ["budhanilkantha", "budhanilkanth", "sleeping vishnu"],
    "garden-of-dreams": ["garden of dreams"],
    thamel: ["thamel"],
  };
  return SPOTS.filter((s) => (alias[s.id] ?? [s.name.toLowerCase()]).some((a) => t.includes(a)) || t.includes(s.name.toLowerCase()));
}

function guideReply(req: AssistantRequest): AssistantReply {
  const last = req.messages[req.messages.length - 1]?.content ?? "";
  const q = last.toLowerCase();
  const from = origin(req.location);
  const fromLabel = req.location ? "you" : BASE.name;
  const named = mentioned(last);
  const ctxSpots = (req.context?.spotIds ?? []).map(spotById).filter((s): s is Spot => !!s);
  const focus = named[0] ?? ctxSpots[0];
  const nearestFirst = byDistance(from, SPOTS);

  const follow = (...x: string[]) => x;

  if (/\b(plan|itinerary|schedule|trip|one[- ]day|day trip|full day|half day)\b/.test(q)) {
    const wanted = named.length ? named : null;
    let pool: Spot[];
    if (wanted && wanted.length >= 2) pool = wanted;
    else if (/\b(patan|bhaktapur|lalitpur)\b/.test(q)) pool = ["dhara", "patan-durbar", "bhaktapur-durbar", "changu-narayan"].map((i) => spotById(i)!);
    else if (/\b(balaju|water|spout)/.test(q)) pool = ["dhara", "ajima", "budhanilkantha", "swayambhunath"].map((i) => spotById(i)!);
    else pool = ["dhara", "swayambhunath", "kathmandu-durbar", "pashupatinath", "boudhanath"].map((i) => spotById(i)!);
    if (/half/.test(q)) pool = pool.slice(0, 3);
    const stops = orderByNearest(from, pool);
    return {
      answer: `Here is a one-day plan, ordered so each stop is close to the last, starting from ${fromLabel === "you" ? "your location" : BASE.name}. I have added a lunch break. Travel times are estimates; open the route in Google Maps for live times. You can reorder, remove or add stops.${/\b(2|two|three|3)[- ]day/.test(q) ? " I can only build one day at a time, so this is day one." : ""}`,
      spotIds: stops.map((s) => s.id),
      festivalIds: [],
      itinerary: { title: /half/.test(q) ? "Half-day heritage trip" : "One-day Kathmandu heritage trip", stopIds: stops.map((s) => s.id) },
      followUps: follow("Make it shorter", "Where can I eat on this route?", "Show me photos of these places"),
      mode: "guide",
    };
  }

  if (/\b(festival|festivals|event|events|mela|jatra|celebrat|happening)\b/.test(q)) {
    const cards = festivalCards(new Date()).filter((f) => f.status !== "past");
    return {
      answer: cards.length
        ? "These are the festivals in this archive's calendar for Balaju and Ward 16. Dates are shown as recorded and follow the lunar calendar, so please confirm with the local committee before travelling."
        : "I have no upcoming festival dates recorded right now. The festival page lists the recurring ones.",
      spotIds: [], festivalIds: cards.slice(0, 4).map((f) => f.id),
      followUps: follow("How do I reach 22 Dhara?", "Plan a one-day trip around Kathmandu"), mode: "guide",
    };
  }

  if (/\b(food|restaurant|restaurants|eat|lunch|dinner|breakfast|cafe|cafes|hungry|momo|newari)\b/.test(q)) {
    const near = focus ?? (req.location ? undefined : spotById("dhara"));
    const where = near ? `near ${near.name}` : "near you";
    return {
      answer: `For food ${where}, look for Newari dishes like bara, chatamari, choila and samay baji, plus momo and dal bhat. I don't have a verified restaurant list, so below you'll get live Google Places results when they are enabled, and otherwise a Google Maps search ${where}.`,
      spotIds: near ? [near.id] : [], festivalIds: [], foodNear: near ? near.id : "me",
      followUps: follow(near ? `How do I reach ${near.name}?` : "What is near me?", "Plan a one-day trip around Kathmandu"), mode: "guide",
    };
  }

  if (/\b(hotel|hotels|stay|accommodation|hostel|guesthouse|sleep|lodging)\b/.test(q)) {
    const near = focus ?? spotById("thamel")!;
    return {
      answer: `For somewhere to stay, Thamel is the usual base for visitors, with many guesthouses and hotels. I don't keep a verified hotel list, so I'll open a Google Maps search near ${near.name}.`,
      spotIds: [near.id], festivalIds: [], foodNear: near.id,
      followUps: follow("Show me restaurants nearby", "Plan a one-day trip around Kathmandu"), mode: "guide",
    };
  }

  if (/\b(reach|get to|getting to|directions?|route|how (do|can) i (get|go)|way to|navigate)\b/.test(q) && focus) {
    const km = haversineKm(from, focus);
    return {
      answer: `${focus.name} is about ${formatKm(km)} in a straight line from ${fromLabel === "you" ? "you" : BASE.name} (${focus.area}). Use the Directions button for the live route, travel time and public transport options in Google Maps.${req.location ? "" : " Allow location access and I can start the route from where you are."}`,
      spotIds: [focus.id], festivalIds: [],
      followUps: follow(`Restaurants near ${focus.name}`, `What else is near ${focus.name}?`), mode: "guide",
    };
  }

  if (/\b(photo|photos|picture|pictures|image|images|pics|show me)\b/.test(q)) {
    const list = named.length ? named : nearestFirst.slice(0, 4);
    return {
      answer: `Here are photographs of ${named.length ? list.map((s) => s.name).join(", ") : "some places to start with"}. Photos of Balaju are from this archive; others come from Wikipedia and carry its credit.`,
      spotIds: list.map((s) => s.id), festivalIds: [],
      followUps: follow("How do I reach the nearest one?", "Plan a one-day trip around Kathmandu"), mode: "guide",
    };
  }

  if (/\b(near|nearby|nearest|close|around me|around here|best places|places to visit|visit)\b/.test(q) || (!named.length && !focus)) {
    const base = focus && !/\bme\b/.test(q) ? focus : null;
    const list = base ? byDistance(base, SPOTS.filter((s) => s.id !== base.id)).slice(0, 4) : nearestFirst.slice(0, 4);
    return {
      answer: base
        ? `Closest to ${base.name}: ${list.map((s) => `${s.name} (${formatKm(haversineKm(base, s))})`).join(", ")}. Distances are straight-line.`
        : `Closest to ${fromLabel === "you" ? "you" : BASE.name}: ${list.map((s) => `${s.name} (${formatKm(haversineKm(from, s))})`).join(", ")}. Distances are straight-line.${req.location ? "" : " Share your location and I'll measure from where you are."}`,
      spotIds: list.map((s) => s.id), festivalIds: [],
      followUps: follow("Plan a one-day trip around Kathmandu", "What festivals are happening nearby?", "Show me restaurants near here"), mode: "guide",
    };
  }

  const s = named[0] ?? focus!;
  return {
    answer: `${s.name}: ${s.blurb} It is in ${s.area}. Open the page for photos, a map and what is nearby.`,
    spotIds: [s.id], festivalIds: [], foodNear: s.id,
    followUps: follow(`How do I reach ${s.name}?`, `Restaurants near ${s.name}`, `Plan a day including ${s.name}`), mode: "guide",
  };
}

// ------------------------------------------------------------------------------------------------ Gemini

function systemPrompt(req: AssistantRequest, festivals: FestivalCard[]) {
  const from = origin(req.location);
  const spots = SPOTS.map((s) => ({
    id: s.id, name: s.name, kind: s.kind, category: s.category, area: s.area, about: s.blurb,
    lat: s.lat, lng: s.lng, km_from_user: req.location ? Number(haversineKm(from, s).toFixed(1)) : undefined,
  }));
  const fest = festivals.map((f) => ({ id: f.id, name: f.name, place: f.place, recorded_date: f.gregorian, status: f.status }));
  return `You are the local travel guide for Balaju and the Kathmandu Valley on a heritage archive website. Be warm, concise and practical (2-5 sentences).

HARD RULES
- Recommend ONLY places from CATALOG and festivals from FESTIVALS, using their exact ids.
- Never invent or quote ratings, prices, opening hours, ticket costs, phone numbers, travel times, or festival dates. Festival dates may only be the recorded_date given, and must be described as recorded and to be confirmed with the local committee.
- Never name a specific restaurant or hotel. For food or stays, give cuisine or dish advice from FOOD_GUIDE and set "foodNear" to the relevant spot id (or "me" if the user shares their location and no spot applies); the app shows live results or a Google Maps search.
- For distances use km_from_user only when present. Otherwise do not state numbers.
- Itineraries: set itinerary.stopIds to 3-6 catalog ids in a sensible visiting order (a lunch break is added by the app). Do not write times; the app calculates them.
- Use the conversation and CONTEXT to resolve follow-ups like "how do I get there?".
- Reply in the user's language.

CATALOG: ${JSON.stringify(spots)}
FESTIVALS: ${JSON.stringify(fest)}
FOOD_GUIDE: ${JSON.stringify(FOOD_GUIDE.map((f) => ({ name: f.name, cuisine: f.cuisine })))}
USER_LOCATION_SHARED: ${req.location ? "yes" : "no (the app starts from " + BASE.name + ")"}
CONTEXT (places from the last reply): ${JSON.stringify(req.context?.spotIds ?? [])}`;
}

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    answer: { type: "STRING" },
    spotIds: { type: "ARRAY", items: { type: "STRING" } },
    festivalIds: { type: "ARRAY", items: { type: "STRING" } },
    itinerary: {
      type: "OBJECT", nullable: true,
      properties: { title: { type: "STRING" }, stopIds: { type: "ARRAY", items: { type: "STRING" } } },
      required: ["title", "stopIds"],
    },
    foodNear: { type: "STRING", nullable: true },
    followUps: { type: "ARRAY", items: { type: "STRING" } },
  },
  required: ["answer", "spotIds", "festivalIds", "followUps"],
};

async function geminiReply(req: AssistantRequest, apiKey: string): Promise<AssistantReply | null> {
  const festivals = festivalCards(new Date());
  const models = Array.from(new Set([process.env.GEMINI_MODEL || "gemini-3.5-flash", "gemini-3.5-flash", "gemini-flash-latest"]));
  const contents = req.messages.slice(-10).map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.content.slice(0, 800) }] }));

  for (const model of models) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: systemPrompt(req, festivals) }] },
          generationConfig: { temperature: 0.4, maxOutputTokens: 900, responseMimeType: "application/json", responseSchema: RESPONSE_SCHEMA },
        }),
      });
      if (!res.ok) continue;
      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) continue;
      const j = JSON.parse(text);
      const stopIds = valid(j.itinerary?.stopIds);
      const fids = (Array.isArray(j.festivalIds) ? j.festivalIds : []).filter((id: unknown) => festivals.some((f) => f.id === id));
      const foodNear = j.foodNear === "me" ? "me" : typeof j.foodNear === "string" && spotById(j.foodNear) ? j.foodNear : undefined;
      return {
        answer: String(j.answer ?? "").slice(0, 1500) || "Here is what I found.",
        spotIds: valid(j.spotIds),
        festivalIds: fids,
        itinerary: stopIds.length >= 2 ? { title: String(j.itinerary.title || "Your day trip").slice(0, 80), stopIds } : undefined,
        foodNear,
        followUps: (Array.isArray(j.followUps) ? j.followUps : []).filter((x: unknown) => typeof x === "string").slice(0, 3),
        mode: "ai",
      };
    } catch {
      /* try the next model */
    }
  }
  return null;
}

export async function answer(req: AssistantRequest): Promise<AssistantReply> {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  if (key) {
    const ai = await geminiReply(req, key);
    if (ai) return ai;
  }
  return guideReply(req);
}
