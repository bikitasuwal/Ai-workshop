"use client";

/**
 * components/discover/SpotMap.tsx: an interactive Leaflet map of spots, with numbered pins,
 * an optional route line and the visitor's own position. Every pin opens a popup with a
 * Google Maps directions link. Tiles are OpenStreetMap.
 */

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type * as LeafletNS from "leaflet";
import { ICON_MARKUP } from "@/components/ui/Icons";
import { mapsDirectionsUrl, type LL } from "@/lib/discover/geo";

export type MapPin = LL & {
  id: string; label: string; note?: string; color?: string; numbered?: boolean;
  /** text or emoji drawn inside the pin (overrides the number) */
  glyph?: string;
  /** built-in icon drawn inside the pin (overrides glyph and number) */
  icon?: "food" | "star";
  /** popup link; defaults to Google Maps directions */
  href?: string; hrefLabel?: string;
};

const loadLeaflet = async () => {
  const mod = await import("leaflet");
  return (mod as unknown as { default?: typeof LeafletNS }).default ?? mod;
};

export default function SpotMap({
  pins,
  user,
  route = false,
  highlightId,
  onPinClick,
  className = "h-[360px]",
  label = "Interactive map",
}: {
  pins: MapPin[];
  user?: LL | null;
  route?: boolean;
  highlightId?: string;
  onPinClick?: (id: string) => void;
  className?: string;
  /** accessible name of the map */
  label?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const clickRef = useRef(onPinClick);
  useEffect(() => { clickRef.current = onPinClick; }, [onPinClick]);

  useEffect(() => {
    if (!box.current) return;
    let cancelled = false;
    let map: LeafletNS.Map | undefined;

    (async () => {
      const L = await loadLeaflet();
      if (cancelled || !box.current) return;
      map = L.map(box.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      const pts: [number, number][] = [];

      if (route && pins.length > 1) {
        L.polyline(pins.map((p) => [p.lat, p.lng] as [number, number]), { color: "#8b2e1f", weight: 4, opacity: 0.75, dashArray: "2 9", lineCap: "round" }).addTo(map);
      }

      pins.forEach((p, i) => {
        const on = p.id === highlightId;
        const el = document.createElement("div");
        el.className = "spot-pin";
        el.style.cssText = `--c:${p.color ?? "#8b2e1f"};${on ? "transform:scale(1.2);" : ""}`;
        if (p.icon) el.innerHTML = ICON_MARKUP[p.icon];
        else el.textContent = p.glyph ?? (p.numbered ? String(i + 1) : "");
        const icon = L.divIcon({ html: el, className: "spot-pin-wrap", iconSize: [34, 34], iconAnchor: [17, 17] });
        const m = L.marker([p.lat, p.lng], { icon, title: p.label, keyboard: true }).addTo(map!);

        const pop = document.createElement("div");
        const h = document.createElement("strong");
        h.textContent = p.label;
        pop.appendChild(h);
        if (p.note) {
          const n = document.createElement("div");
          n.textContent = p.note;
          n.style.cssText = "font-size:12px;opacity:.75;margin-top:2px";
          pop.appendChild(n);
        }
        const a = document.createElement("a");
        a.href = p.href ?? mapsDirectionsUrl(p, user ?? undefined);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = p.hrefLabel ?? "Directions in Google Maps →";
        a.style.cssText = "display:block;margin-top:6px;color:#8b2e1f;font-weight:600";
        pop.appendChild(a);
        m.bindPopup(pop);
        m.on("click", () => clickRef.current?.(p.id));
        pts.push([p.lat, p.lng]);
      });

      if (user) {
        const dot = document.createElement("div");
        dot.className = "spot-user";
        L.marker([user.lat, user.lng], {
          icon: L.divIcon({ html: dot, className: "spot-pin-wrap", iconSize: [18, 18], iconAnchor: [9, 9] }),
          title: "You are here",
          interactive: false,
        }).addTo(map);
        pts.push([user.lat, user.lng]);
      }

      if (pts.length > 1) map.fitBounds(L.latLngBounds(pts).pad(0.25), { maxZoom: 15 });
      else if (pts.length === 1) map.setView(pts[0], 15);
      else map.setView([27.7172, 85.324], 11);
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [pins, user, route, highlightId]);

  return <div ref={box} className={`z-0 w-full overflow-hidden rounded-3xl border border-wood/10 bg-paper shadow-sm ${className}`} role="application" aria-label={label} />;
}
