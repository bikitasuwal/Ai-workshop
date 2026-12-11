"use client";

/**
 * components/nani/NaniMapPreview.tsx
 *
 * The small live 3D map shown inside a Nani chat answer, just above the
 * "View 3D Map" link. It reuses the same MapLibre setup as the /map page
 * (OpenFreeMap Liberty vector tiles with 3D buildings, and an OSM raster
 * fallback if the style fails to load), centred on one answer's place.
 *
 * MapLibre touches the DOM and WebGL, so ChatPanel imports this file with
 * `ssr: false` and only when an answer actually has a map link.
 */
import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

import type { ChatMapPoint } from "@/lib/nani/chat-data";

// Turbopack emits MapLibre's worker as a hashed media file that the library cannot
// find through import.meta.url, so it falls back to the page URL (HTML) and the worker
// fails. Point it at the copy shipped in /public instead. The dev build needs the
// -dev worker that matches its main module; production uses the regular one.
maplibregl.setWorkerUrl(
  process.env.NODE_ENV === "development"
    ? "/maplibre/maplibre-gl-worker-dev.mjs"
    : "/maplibre/maplibre-gl-worker.mjs",
);

/** Flat 2D tiles, used only if the 3D style cannot load. */
const OSM_RASTER_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: "raster",
      tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      tileSize: 256,
      attribution: "&copy; OpenStreetMap contributors",
    },
  },
  layers: [{ id: "osm-tiles", type: "raster", source: "osm", minzoom: 0, maxzoom: 19 }],
};

/** A marker matching the pins on the full 3D map; numbered only for route stops. */
function makeMarkerEl(order?: number): HTMLDivElement {
  const el = document.createElement("div");
  const size = order === undefined ? 22 : 30;
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.borderRadius = "9999px";
  el.style.background = "#B83A24";
  el.style.border = "2.5px solid #F7D27A";
  el.style.color = "#FAF3E8";
  el.style.display = "flex";
  el.style.alignItems = "center";
  el.style.justifyContent = "center";
  el.style.fontFamily = "'JetBrains Mono', monospace";
  el.style.fontWeight = "700";
  el.style.fontSize = "12px";
  el.style.boxShadow = "0 4px 12px rgba(0,0,0,0.45)";
  el.textContent = order === undefined ? "" : String(order);
  return el;
}

export default function NaniMapPreview({ point, label }: { point: ChatMapPoint; label: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const map = new maplibregl.Map({
      container,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [point.lng, point.lat],
      zoom: 16,
      pitch: 48,
      bearing: -12,
      attributionControl: false,
    });

    // Keep the page's own scrolling natural: wheel and double-click stay with the chat,
    // while drag and pinch still let the visitor look around the little map.
    map.scrollZoom.disable();
    map.doubleClickZoom.disable();
    map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-left");

    let fallbackApplied = false;
    map.on("error", () => {
      if (fallbackApplied) return;
      fallbackApplied = true;
      map.setStyle(OSM_RASTER_STYLE);
    });

    new maplibregl.Marker({ element: makeMarkerEl(point.order) })
      .setLngLat([point.lng, point.lat])
      .addTo(map);

    return () => map.remove();
  }, [point]);

  return (
    <div
      className="mt-2 h-40 w-[260px] max-w-full overflow-hidden rounded-lg ring-1 ring-gold/40"
      aria-label={label}
    >
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}
