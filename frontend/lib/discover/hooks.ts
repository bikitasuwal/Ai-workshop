"use client";

/** lib/discover/hooks.ts: client hooks shared by the discovery components. */

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useMemo } from "react";
import type { LL } from "./geo";
import { festivalCards } from "./festivals";
import { DISCOVER_TEXT, type DiscoverText } from "./text";
import { useLanguage } from "@/i18n/LanguageContext";
import type { SpotMedia } from "@/app/api/spots/media/route";

// ------------------------------------------------------------------ location (only with the visitor's permission)

export type LocStatus = "idle" | "asking" | "granted" | "denied" | "unsupported";
const KEY = "balaju-user-location";
let shared: LL | null = null;
let restored = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((f) => f());

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!restored) {
    restored = true;
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) {
        shared = JSON.parse(raw);
        cb();
      }
    } catch { /* storage blocked: ignore */ }
  }
  return () => void listeners.delete(cb);
}

export function useLocation() {
  const location = useSyncExternalStore(subscribe, () => shared, () => null);
  const [local, setLocal] = useState<LocStatus>("idle");
  const status: LocStatus = location ? "granted" : local === "granted" ? "idle" : local;

  const request = useCallback(() => {
    if (!("geolocation" in navigator)) return setLocal("unsupported");
    setLocal("asking");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        shared = { lat: p.coords.latitude, lng: p.coords.longitude };
        try { sessionStorage.setItem(KEY, JSON.stringify(shared)); } catch { /* ignore */ }
        setLocal("granted");
        notify();
      },
      () => setLocal("denied"),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, []);

  const clear = useCallback(() => {
    shared = null;
    try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
    setLocal("idle");
    notify();
  }, []);

  return { location, status, request, clear };
}

// ------------------------------------------------------------------ spot photos + summaries

const mediaCache = new Map<string, SpotMedia>();

export function useSpotMedia(ids: string[]) {
  const key = ids.join(",");
  const [, tick] = useState(0);
  useEffect(() => {
    const missing = key.split(",").filter((id) => id && !mediaCache.has(id));
    if (!missing.length) return;
    let live = true;
    fetch(`/api/spots/media?ids=${missing.join(",")}`)
      .then((r) => r.json())
      .then((d: Record<string, SpotMedia>) => {
        missing.forEach((id) => mediaCache.set(id, d[id] ?? {}));
        if (live) tick((n) => n + 1);
      })
      .catch(() => {
        missing.forEach((id) => mediaCache.set(id, {}));
        if (live) tick((n) => n + 1);
      });
    return () => { live = false; };
  }, [key]);
  return (id: string): SpotMedia | undefined => mediaCache.get(id);
}

// ------------------------------------------------------------------ festivals with today's status

const noop = () => () => {};
/** Today as a day number. Null during server render, so no clock is read while prerendering. */
function useToday(): number | null {
  return useSyncExternalStore(noop, () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000), () => null);
}

export function useFestivals() {
  const day = useToday();
  return useMemo(() => {
    if (day === null) return festivalCards();
    const d = new Date(day * 86400000); // `day` is already shifted to the local calendar day
    return festivalCards(new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  }, [day]);
}

// ------------------------------------------------------------------ interface text in the site's language

export function useDiscoverText(): DiscoverText {
  const { isNepali } = useLanguage();
  return DISCOVER_TEXT[isNepali ? "ne" : "en"];
}
