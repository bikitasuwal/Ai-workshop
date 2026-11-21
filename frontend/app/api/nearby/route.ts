import { NextRequest, NextResponse } from "next/server";
import { haversineKm } from "@/lib/discover/geo";

/**
 * GET /api/nearby?lat=..&lng=..&type=restaurant|cafe|lodging|tourist_attraction
 *
 * Live results from Google Places API (New) when GOOGLE_MAPS_API_KEY is set on the server.
 * Without a key it answers { live: false } and the UI falls back to a food guide and a Google Maps search.
 * Ratings, price levels and links are passed through exactly as Google returns them; nothing is filled in.
 */
export type NearbyPlace = {
  id: string; name: string; address?: string; lat: number; lng: number; km: number;
  rating?: number; ratingCount?: number; priceLevel?: string; kind?: string; mapsUrl?: string; photo?: string;
};

type GPlace = {
  id: string; displayName?: { text: string }; formattedAddress?: string; location: { latitude: number; longitude: number };
  rating?: number; userRatingCount?: number; priceLevel?: string; primaryTypeDisplayName?: { text: string };
  googleMapsUri?: string; photos?: { name: string }[];
};

const TYPES = new Set(["restaurant", "cafe", "lodging", "tourist_attraction"]);
const PRICE: Record<string, string> = {
  PRICE_LEVEL_INEXPENSIVE: "$", PRICE_LEVEL_MODERATE: "$$", PRICE_LEVEL_EXPENSIVE: "$$$", PRICE_LEVEL_VERY_EXPENSIVE: "$$$$",
};

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const lat = Number(p.get("lat"));
  const lng = Number(p.get("lng"));
  const type = p.get("type") ?? "restaurant";
  const key = (process.env.GOOGLE_MAPS_API_KEY || "").trim();

  if (!Number.isFinite(lat) || !Number.isFinite(lng) || !TYPES.has(type)) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  if (!key) return NextResponse.json({ live: false, places: [] });

  try {
    const r = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.priceLevel,places.primaryTypeDisplayName,places.googleMapsUri,places.photos.name",
      },
      body: JSON.stringify({
        includedTypes: [type],
        maxResultCount: 12,
        rankPreference: "DISTANCE",
        locationRestriction: { circle: { center: { latitude: lat, longitude: lng }, radius: 2000 } },
      }),
      next: { revalidate: 3600 },
    });
    if (!r.ok) return NextResponse.json({ live: false, places: [], error: `Places API ${r.status}` });
    const j = await r.json();
    const places: NearbyPlace[] = (j.places ?? []).map((x: GPlace): NearbyPlace => ({
      id: x.id,
      name: x.displayName?.text ?? "Unnamed place",
      address: x.formattedAddress,
      lat: x.location.latitude,
      lng: x.location.longitude,
      km: haversineKm({ lat, lng }, { lat: x.location.latitude, lng: x.location.longitude }),
      rating: x.rating,
      ratingCount: x.userRatingCount,
      priceLevel: x.priceLevel ? PRICE[x.priceLevel] : undefined,
      kind: x.primaryTypeDisplayName?.text,
      mapsUrl: x.googleMapsUri,
      photo: x.photos?.[0]?.name ? `/api/nearby/photo?name=${encodeURIComponent(x.photos[0].name)}` : undefined,
    }));
    return NextResponse.json({ live: true, places });
  } catch {
    return NextResponse.json({ live: false, places: [] });
  }
}
