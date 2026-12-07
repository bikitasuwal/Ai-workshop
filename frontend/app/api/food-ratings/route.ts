import { NextRequest, NextResponse } from "next/server";
import { haversineKm } from "@/lib/discover/geo";

/**
 * POST /api/food-ratings   { places: [{ id, name, lat, lng }] }   (max 12 per call)
 *
 * Looks each place up in Google Places (Text Search, New) by name near its position and returns Google's
 * own rating, review count, price level and Maps link. Needs GOOGLE_MAPS_API_KEY on the server (Places API
 * (New) enabled); without it the answer is { enabled: false } and no rating is shown anywhere.
 * A place only gets a rating if Google returns a match within 200 m; results are cached for a day so each
 * place is looked up at most once a day per server instance. Nothing is estimated or filled in.
 */
export type PlaceRating = { rating?: number; count?: number; price?: string; url?: string };

type Q = { id: string; name: string; lat: number; lng: number };
type GResult = {
  displayName?: { text: string }; location?: { latitude: number; longitude: number };
  rating?: number; userRatingCount?: number; priceLevel?: string; googleMapsUri?: string;
};

const PRICE: Record<string, string> = {
  PRICE_LEVEL_INEXPENSIVE: "$", PRICE_LEVEL_MODERATE: "$$", PRICE_LEVEL_EXPENSIVE: "$$$", PRICE_LEVEL_VERY_EXPENSIVE: "$$$$",
};
const DAY = 86_400_000;
const cache = new Map<string, { at: number; value: PlaceRating | null }>();
let denied = false; // the key exists but Places API (New) is not enabled for it

async function lookup(q: Q, key: string): Promise<PlaceRating | null> {
  const hit = cache.get(q.id);
  if (hit && Date.now() - hit.at < DAY) return hit.value;
  let value: PlaceRating | null = null;
  try {
    const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "places.displayName,places.location,places.rating,places.userRatingCount,places.priceLevel,places.googleMapsUri",
      },
      body: JSON.stringify({
        textQuery: q.name,
        maxResultCount: 3,
        locationBias: { circle: { center: { latitude: q.lat, longitude: q.lng }, radius: 200 } },
      }),
    });
    if (r.status === 401 || r.status === 403) { denied = true; return null; }
    if (r.ok) {
      const j = await r.json();
      const best = ((j.places ?? []) as GResult[])
        .filter((p) => p.location && haversineKm(q, { lat: p.location.latitude, lng: p.location.longitude }) <= 0.2)
        .sort((a, b) => haversineKm(q, { lat: a.location!.latitude, lng: a.location!.longitude }) - haversineKm(q, { lat: b.location!.latitude, lng: b.location!.longitude }))[0];
      if (best && best.rating !== undefined) {
        value = { rating: best.rating, count: best.userRatingCount, price: best.priceLevel ? PRICE[best.priceLevel] : undefined, url: best.googleMapsUri };
      }
    }
  } catch {
    /* leave value null: no rating is better than a wrong one */
  }
  cache.set(q.id, { at: Date.now(), value });
  return value;
}

export async function POST(req: NextRequest) {
  const key = (process.env.GOOGLE_MAPS_API_KEY || "").trim();
  if (!key) return NextResponse.json({ enabled: false, ratings: {} });

  const body = await req.json().catch(() => ({}));
  const places: Q[] = (Array.isArray(body?.places) ? body.places : [])
    .filter((p: Q) => p && typeof p.id === "string" && typeof p.name === "string" && Number.isFinite(p.lat) && Number.isFinite(p.lng))
    .slice(0, 12)
    .map((p: Q) => ({ id: p.id.slice(0, 40), name: p.name.slice(0, 120), lat: p.lat, lng: p.lng }));

  const out: Record<string, PlaceRating> = {};
  await Promise.all(places.map(async (p) => { const v = await lookup(p, key); if (v) out[p.id] = v; }));
  if (denied) return NextResponse.json({ enabled: false, ratings: {}, error: "Places API (New) is not enabled for this key" });
  return NextResponse.json({ enabled: true, ratings: out });
}
