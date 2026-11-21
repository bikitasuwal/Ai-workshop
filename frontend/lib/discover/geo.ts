/** lib/discover/geo.ts: distances, travel estimates and Google Maps links. No network, no keys. */

export type LL = { lat: number; lng: number };

export function haversineKm(a: LL, b: LL): number {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export const formatKm = (km: number) => (km < 1 ? `${Math.round(km * 20) * 50} m` : `${km.toFixed(1)} km`);

/**
 * Rough road estimate: straight-line distance x 1.4, at about 20 km/h in valley traffic.
 * It is an ESTIMATE and is always labelled as one; live times come from Google Maps.
 */
export function estimateTravel(a: LL, b: LL) {
  const km = haversineKm(a, b) * 1.4;
  return { km, minutes: Math.max(5, Math.round(((km / 20) * 60) / 5) * 5) };
}

export const formatMinutes = (m: number) =>
  m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`;

/** Order stops by repeatedly visiting the nearest unvisited one, starting from `start`. */
export function orderByNearest<T extends LL>(start: LL, stops: T[]): T[] {
  const left = [...stops];
  const out: T[] = [];
  let cur: LL = start;
  while (left.length) {
    let best = 0;
    for (let i = 1; i < left.length; i++) if (haversineKm(cur, left[i]) < haversineKm(cur, left[best])) best = i;
    const [next] = left.splice(best, 1);
    out.push(next);
    cur = next;
  }
  return out;
}

const coord = (p: LL) => `${p.lat},${p.lng}`;
const enc = encodeURIComponent;

export const mapsPlaceUrl = (p: LL) => `https://www.google.com/maps/search/?api=1&query=${coord(p)}`;
export const mapsSearchUrl = (query: string, near?: LL) =>
  `https://www.google.com/maps/search/${enc(query)}${near ? `/@${near.lat},${near.lng},15z` : ""}`;
export function mapsDirectionsUrl(to: LL, from?: LL, mode: "driving" | "walking" | "transit" = "driving") {
  return `https://www.google.com/maps/dir/?api=1&destination=${coord(to)}${from ? `&origin=${coord(from)}` : ""}&travelmode=${mode}`;
}
/** One Google Maps route through every stop (Google accepts up to 9 waypoints in this URL form). */
export function mapsRouteUrl(stops: LL[], origin?: LL) {
  const pts = origin ? [origin, ...stops] : stops;
  if (pts.length < 2) return pts[0] ? mapsPlaceUrl(pts[0]) : "https://www.google.com/maps";
  const [first, ...rest] = pts;
  const dest = rest[rest.length - 1];
  const mid = rest.slice(0, -1).slice(0, 9);
  return `https://www.google.com/maps/dir/?api=1&origin=${coord(first)}&destination=${coord(dest)}${mid.length ? `&waypoints=${mid.map(coord).join("|")}` : ""}&travelmode=driving`;
}

/**
 * Embeddable map. With a (referrer-restricted) Maps Embed API key, a real route/place embed.
 * Without one, the keyless embed form of Google Maps, which still shows the place or route.
 */
export function mapsEmbedUrl(opts: { stops?: LL[]; place?: LL; query?: string; key?: string }) {
  const { stops, place, query, key } = opts;
  if (key) {
    if (stops && stops.length >= 2) {
      const [o, ...rest] = stops;
      const d = rest[rest.length - 1];
      const wp = rest.slice(0, -1);
      return `https://www.google.com/maps/embed/v1/directions?key=${key}&origin=${coord(o)}&destination=${coord(d)}${wp.length ? `&waypoints=${wp.map(coord).join("|")}` : ""}`;
    }
    return `https://www.google.com/maps/embed/v1/search?key=${key}&q=${enc(query ?? (place ? coord(place) : "Kathmandu"))}`;
  }
  if (stops && stops.length >= 2) {
    const [o, ...rest] = stops;
    return `https://maps.google.com/maps?saddr=${coord(o)}&daddr=${rest.map(coord).join("+to:")}&output=embed`;
  }
  return `https://maps.google.com/maps?q=${enc(query ?? (place ? coord(place) : "Kathmandu"))}&z=15&output=embed`;
}
