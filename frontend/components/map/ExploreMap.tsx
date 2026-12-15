import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  AlertTriangle,
  ArrowLeft,
  Box,
  CheckCircle2,
  Compass,
  Crosshair,
  Info,
  Languages,
  Loader2,
  MapPin,
  Navigation,
  RefreshCw,
  Route,
  Square,
} from 'lucide-react';
import {
  GPS_DESTINATIONS,
  PHOTO_BASE_PATH,
  type GpsDestination,
} from '@/lib/map/destinations';
import {
  distanceToPolylineMeters,
  fetchPedestrianRoute,
  formatDistance,
  formatDuration,
  haversineDistanceMeters,
  type LatLng,
  type PedestrianRoute,
} from '@/lib/map/routing';
import {
  translateDirectionInstruction,
  UI_COPY,
  type Language,
} from '@/lib/map/translations';

interface RealWorldMapProps {
  lang: Language;
  onToggleLang: () => void;
  initialDestinationId?: string | null;
  autoStartNavigation?: boolean;
  onExploreInformation: (heritageId: string) => void;
  onReturnToGame: () => void;
  onRouteMetricsChange?: (destId: string, distanceMeters: number | null) => void;
}

type GpsStatus = 'idle' | 'requesting' | 'active' | 'denied' | 'unavailable';

const OSM_RASTER_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '&copy; OpenStreetMap contributors',
    },
  },
  layers: [
    {
      id: 'osm-tiles',
      type: 'raster',
      source: 'osm',
      minzoom: 0,
      maxzoom: 19,
    },
  ],
};

function makeDestinationMarkerEl(order: number, isSelected: boolean): HTMLDivElement {
  const el = document.createElement('div');
  const bg = isSelected ? '#B83A24' : '#2D1D14';
  const border = isSelected ? '#F7D27A' : '#C89232';
  const size = isSelected ? 38 : 32;

  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.borderRadius = '9999px';
  el.style.background = bg;
  el.style.border = `2.5px solid ${border}`;
  el.style.color = '#FAF3E8';
  el.style.display = 'flex';
  el.style.alignItems = 'center';
  el.style.justifyContent = 'center';
  el.style.fontFamily = "'JetBrains Mono', monospace";
  el.style.fontWeight = '700';
  el.style.fontSize = '13px';
  el.style.boxShadow = '0 6px 16px rgba(0,0,0,0.45)';
  el.style.cursor = 'pointer';
  el.textContent = String(order);
  return el;
}

function makeUserMarkerEl(isManual: boolean): HTMLDivElement {
  const el = document.createElement('div');
  const color = isManual ? '#C89232' : '#2563EB';
  el.style.width = '18px';
  el.style.height = '18px';
  el.style.borderRadius = '9999px';
  el.style.background = color;
  el.style.border = '3px solid #FFFFFF';
  el.style.boxShadow = '0 0 0 5px rgba(37,99,235,0.28), 0 4px 10px rgba(0,0,0,0.4)';
  return el;
}

export const RealWorldMap: React.FC<RealWorldMapProps> = ({
  lang,
  onToggleLang,
  initialDestinationId,
  autoStartNavigation = false,
  onExploreInformation,
  onReturnToGame,
  onRouteMetricsChange,
}) => {
  const copy = UI_COPY[lang];
  const isNe = lang === 'ne';

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);
  const destMarkersRef = useRef<maplibregl.Marker[]>([]);
  const userMarkerRef = useRef<maplibregl.Marker | null>(null);
  const watchIdRef = useRef<number | null>(null);
  const liveWatchIdRef = useRef<number | null>(null);
  const isManualStartRef = useRef(false);
  const lastRerouteTimeRef = useRef<number>(0);
  const autoStartTriggeredRef = useRef<boolean>(false);
  const didInitialGpsRef = useRef<boolean>(false);
  const fallbackAppliedRef = useRef<boolean>(false);

  const [selectedDestId, setSelectedDestId] = useState<string>(
    initialDestinationId || GPS_DESTINATIONS[0].id
  );
  const [is3DPitch, setIs3DPitch] = useState<boolean>(true);
  const [gpsStatus, setGpsStatus] = useState<GpsStatus>('idle');
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [gpsAccuracy, setGpsAccuracy] = useState<number | null>(null);
  const [userPos, setUserPos] = useState<LatLng | null>(null);
  const [isManualStart, setIsManualStart] = useState<boolean>(false);
  const [manualPickMode, setManualPickMode] = useState<boolean>(false);

  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [routeLoading, setRouteLoading] = useState<boolean>(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [activeRoute, setActiveRoute] = useState<PedestrianRoute | null>(null);
  const [rerouteNotice, setRerouteNotice] = useState<string | null>(null);
  const [arrived, setArrived] = useState<boolean>(false);

  const selectedDestination: GpsDestination = useMemo(
    () => GPS_DESTINATIONS.find((d) => d.id === selectedDestId) ?? GPS_DESTINATIONS[0],
    [selectedDestId]
  );

  // Helper to sync pedestrian GeoJSON route into MapLibre source/layers
  const syncRouteToMap = useCallback((map: maplibregl.Map, route: PedestrianRoute | null) => {
    type GeoData = Parameters<maplibregl.GeoJSONSource['setData']>[0];
    const emptyGeo: GeoData = { type: 'FeatureCollection', features: [] };
    const geo: GeoData =
      route && route.coordinates.length > 0
        ? {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              properties: {},
              geometry: {
                type: 'LineString',
                coordinates: route.coordinates.map(([lat, lng]) => [lng, lat]),
              },
            },
          ],
        }
        : emptyGeo;

    const attempt = () => {
      const existing = map.getSource('ward16-route') as maplibregl.GeoJSONSource | undefined;
      try {
        if (existing) {
          existing.setData(geo);
          console.debug('[ward16-map] route source updated, coords:', route?.coordinates.length ?? 0);
        } else {
          map.addSource('ward16-route', { type: 'geojson', data: geo });
          map.addLayer({
            id: 'ward16-route-outline',
            type: 'line',
            source: 'ward16-route',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#2563EB', 'line-width': 6, 'line-opacity': 0.92 },
          });
          map.addLayer({
            id: 'ward16-route-dash',
            type: 'line',
            source: 'ward16-route',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: {
              'line-color': '#BFDBFE',
              'line-width': 2.5,
              'line-dasharray': [2, 2],
              'line-opacity': 0.95,
            },
          });
          console.debug('[ward16-map] route source + layers added');
        }
      } catch (err) {
        console.error('[ward16-map] failed to draw route layer:', err);
      }
    };

    if (!map.isStyleLoaded()) {
      console.debug('[ward16-map] style not loaded — deferring route draw until idle');
      map.once('idle', () => {
        if (mapInstanceRef.current !== map) return;
        attempt();
      });
      return;
    }

    attempt();
  }, []);

  const calculateAndShowRoute = useCallback(
    async (origin: LatLng, dest: GpsDestination, isReroute = false) => {
      setRouteLoading(true);
      setRouteError(null);
      if (isReroute) {
        setRerouteNotice(copy.rerouteMsg);
      }
      try {
        const route = await fetchPedestrianRoute(origin, { lat: dest.lat, lng: dest.lng });
        console.debug('[ward16-map] route received', {
          provider: route.provider,
          coords: route.coordinates.length,
          first: route.coordinates[0],
          last: route.coordinates[route.coordinates.length - 1],
          distanceMeters: route.distanceMeters,
          durationSeconds: route.durationSeconds,
        });
        setActiveRoute(route);
        onRouteMetricsChange?.(dest.id, route.distanceMeters);
        if (isReroute) {
          window.setTimeout(() => setRerouteNotice(null), 3500);
        }
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Unable to calculate pedestrian walking route right now.';
        setRouteError(msg);
      } finally {
        setRouteLoading(false);
      }
    },
    [copy.rerouteMsg, onRouteMetricsChange]
  );

  // Initialize MapLibre GL JS (3D vector buildings via OpenFreeMap Liberty with resilient OSM raster fallback)
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const initialTarget = initialDestinationId
      ? GPS_DESTINATIONS.find((d) => d.id === initialDestinationId)
      : null;

    // Serve MapLibre's web worker from /public so webpack/Next doesn't try
    // to resolve it as a module (which returned HTML → worker MIME failure).
    maplibregl.setWorkerUrl('/maplibre-gl-worker.mjs');

    const map = new maplibregl.Map({
      container,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: initialTarget ? [initialTarget.lng, initialTarget.lat] : [85.307, 27.7263],
      zoom: initialTarget ? 16 : 14.8,
      pitch: 48,
      bearing: -12,
      attributionControl: false,
    });

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right');
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left');

    map.on('error', (e) => {
      console.warn('[ward16-map] map error:', e?.error?.message ?? e);
      if (!fallbackAppliedRef.current) {
        fallbackAppliedRef.current = true;
        console.warn('[ward16-map] switching to OSM raster fallback style');
        map.setStyle(OSM_RASTER_STYLE);
      }
    });

    mapInstanceRef.current = map;

    return () => {
      if (watchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      if (liveWatchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(liveWatchIdRef.current);
      }
      destMarkersRef.current.forEach((m) => m.remove());
      destMarkersRef.current = [];
      userMarkerRef.current?.remove();
      userMarkerRef.current = null;
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Toggle 3D pitch vs top-down
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    map.easeTo({
      pitch: is3DPitch ? 48 : 0,
      bearing: is3DPitch ? -12 : 0,
      duration: 500,
    });
  }, [is3DPitch]);

  useEffect(() => {
    if (initialDestinationId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync selection when prop changes
      setSelectedDestId(initialDestinationId);
      const target = GPS_DESTINATIONS.find((d) => d.id === initialDestinationId);
      if (target && mapInstanceRef.current) {
        mapInstanceRef.current.flyTo({ center: [target.lng, target.lat], zoom: 16, duration: 750 });
      }
    }
  }, [initialDestinationId]);

  // Sync User Location Marker
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    userMarkerRef.current?.remove();
    userMarkerRef.current = null;
    if (!userPos) return;

    const el = makeUserMarkerEl(isManualStart);
    userMarkerRef.current = new maplibregl.Marker({ element: el })
      .setLngLat([userPos.lng, userPos.lat])
      .addTo(map);
  }, [userPos, isManualStart]);

  // Ward 16 administrative boundary — OpenStreetMap relation 16110486 (ODbL), /data/ward16.json
  const addWardBoundary = useCallback(() => {
    const map = mapInstanceRef.current;
    if (!map || !map.isStyleLoaded()) return;

    fetch('/data/ward16.json')
      .then((r) => {
        if (!r.ok) throw new Error(`ward16.json ${r.status}`);
        return r.json();
      })
      .then((feature: GeoJSON.Feature) => {
        if (map.getSource('ward16-boundary')) return;
        const ring: number[][] =
          (feature?.geometry as GeoJSON.Polygon | undefined)?.coordinates?.[0] ?? [];
        const labelPoint =
          ring.length > 2
            ? {
                type: 'Feature' as const,
                geometry: {
                  type: 'Point' as const,
                  coordinates: [
                    ring.reduce((a, c) => a + c[0], 0) / ring.length,
                    ring.reduce((a, c) => a + c[1], 0) / ring.length,
                  ],
                },
                properties: { kind: 'label', name: 'Ward 16' },
              }
            : null;
        const fc: GeoJSON.FeatureCollection = {
          type: 'FeatureCollection',
          features: [
            { ...feature, properties: { ...(feature.properties ?? {}), kind: 'boundary' } },
            ...(labelPoint ? [labelPoint] : []),
          ],
        };
        map.addSource('ward16-boundary', { type: 'geojson', data: fc });
        map.addLayer({
          id: 'ward16-fill',
          type: 'fill',
          source: 'ward16-boundary',
          filter: ['==', ['get', 'kind'], 'boundary'],
          paint: { 'fill-color': '#B83A24', 'fill-opacity': 0.04 },
        });
        map.addLayer({
          id: 'ward16-line',
          type: 'line',
          source: 'ward16-boundary',
          filter: ['==', ['get', 'kind'], 'boundary'],
          paint: {
            'line-color': '#8E2B20',
            'line-width': 4,
            'line-opacity': 0.95,
          },
        });
        if (labelPoint) {
          map.addLayer({
            id: 'ward16-label',
            type: 'symbol',
            source: 'ward16-boundary',
            filter: ['==', ['get', 'kind'], 'label'],
            layout: {
              'text-field': 'Ward 16',
              'text-size': 13,
              'text-font': ['Open Sans Semibold', 'Arial Unicode MS Regular'],
            },
            paint: {
              'text-color': '#8E2B20',
              'text-halo-color': '#F7EFE2',
              'text-halo-width': 1.5,
            },
          });
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (map.isStyleLoaded()) {
      addWardBoundary();
    } else {
      map.once('load', addWardBoundary);
      map.once('idle', addWardBoundary);
    }
    return () => {
      map.off('load', addWardBoundary);
      map.off('idle', addWardBoundary);
    };
  }, [addWardBoundary]);

  // Sync Active Pedestrian Route onto MapLibre + re-sync on style reload
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const applyRoute = () => {
      syncRouteToMap(map, activeRoute);
      if (activeRoute && activeRoute.coordinates.length > 1) {
        const bounds = new maplibregl.LngLatBounds();
        activeRoute.coordinates.forEach(([lat, lng]) => bounds.extend([lng, lat]));
        map.fitBounds(bounds, { padding: 75, maxZoom: 17, duration: 650 });
      }
    };

    if (map.isStyleLoaded()) {
      applyRoute();
    } else {
      map.once('styledata', applyRoute);
      map.once('idle', applyRoute);
    }
  }, [activeRoute, syncRouteToMap]);

  // Redraw the route line after any style reload (e.g. OSM raster fallback
  // calls setStyle(), which removes all sources and layers).
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const reapply = () => {
      syncRouteToMap(map, activeRoute);
      addWardBoundary();
    };
    map.on('styledata', reapply);
    return () => {
      map.off('styledata', reapply);
    };
  }, [activeRoute, syncRouteToMap, addWardBoundary]);

  // Sync the 4 Main GPS Destination Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    destMarkersRef.current.forEach((m) => m.remove());
    destMarkersRef.current = GPS_DESTINATIONS.map((dest) => {
      const el = makeDestinationMarkerEl(dest.routeOrder, dest.id === selectedDestId);
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelectedDestId(dest.id);
        setArrived(false);
        map.flyTo({ center: [dest.lng, dest.lat], zoom: 16, duration: 600 });
        if (isNavigating && userPos) {
          calculateAndShowRoute(userPos, dest, false);
        }
      });
      return new maplibregl.Marker({ element: el })
        .setLngLat([dest.lng, dest.lat])
        .addTo(map);
    });
  }, [calculateAndShowRoute, isNavigating, selectedDestId, userPos]);

  const requestGpsLocation = useCallback((): Promise<LatLng | null> => {
    return new Promise((resolve) => {
      if (!('geolocation' in navigator)) {
        setGpsStatus('unavailable');
        setGpsError(copy.gpsUnavailableMsg);
        resolve(null);
        return;
      }

      setGpsStatus('requesting');
      setGpsError(null);

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setGpsStatus('active');
          setGpsAccuracy(pos.coords.accuracy);
          setUserPos(coords);
          setIsManualStart(false);
          isManualStartRef.current = false;
          const liveMap = mapInstanceRef.current;
          if (liveMap) {
            liveMap.flyTo({ center: [coords.lng, coords.lat], zoom: 15, duration: 900 });
          }
          if (navigator.geolocation && liveWatchIdRef.current === null) {
            liveWatchIdRef.current = navigator.geolocation.watchPosition(
              (live) => {
                setGpsAccuracy(live.coords.accuracy);
                const p = { lat: live.coords.latitude, lng: live.coords.longitude };
                setUserPos((prev) => (isManualStartRef.current ? prev : p));
              },
              () => { },
              { enableHighAccuracy: true, maximumAge: 5000 }
            );
          }
          if (pos.coords.accuracy > 100) {
            setGpsError(
              isNe
                ? `जीपीएस शुद्धता कम छ (~${Math.round(pos.coords.accuracy)} मी.)। खुला ठाउँमा जाँदा शुद्धता बढ्छ।`
                : `GPS signal accuracy is low (~${Math.round(pos.coords.accuracy)} m). Moving outdoors improves turn accuracy.`
            );
          }
          resolve(coords);
        },
        (err) => {
          if (err.code === err.PERMISSION_DENIED) {
            setGpsStatus('denied');
            setGpsError(copy.gpsDeniedMsg);
          } else {
            setGpsStatus('unavailable');
            setGpsError(copy.gpsUnavailableMsg);
          }
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 3000 }
      );
    });
  }, [copy.gpsDeniedMsg, copy.gpsUnavailableMsg, isNe]);

  useEffect(() => {
    if (didInitialGpsRef.current) return;
    didInitialGpsRef.current = true;
    requestGpsLocation();
  }, [requestGpsLocation]);

  const handleStopNavigation = useCallback(() => {
    if (watchIdRef.current !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsNavigating(false);
    setActiveRoute(null);
    setRerouteNotice(null);
    setArrived(false);
  }, []);

  const handleStartNavigation = useCallback(
    async (dest: GpsDestination = selectedDestination) => {
      setArrived(false);
      let startOrigin = userPos;
      let usingFallbackManual = isManualStart;

      if (!startOrigin) {
        startOrigin = await requestGpsLocation();
      }

      if (!startOrigin) {
        // Explicit manual fallback at Sorakhutte Chowk so real pedestrian routing displays cleanly
        startOrigin = { lat: 27.7176, lng: 85.3112 };
        usingFallbackManual = true;
        setUserPos(startOrigin);
        setIsManualStart(true);
        isManualStartRef.current = true;
        setManualPickMode(false);
        setGpsError(copy.usingManualSorakhutteMsg);
      }

      setIsNavigating(true);
      await calculateAndShowRoute(startOrigin, dest, false);

      if (!usingFallbackManual && 'geolocation' in navigator) {
        if (watchIdRef.current !== null) {
          navigator.geolocation.clearWatch(watchIdRef.current);
        }
        watchIdRef.current = navigator.geolocation.watchPosition(
          (pos) => {
            const livePos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            setUserPos(livePos);
            setGpsAccuracy(pos.coords.accuracy);
            setGpsStatus('active');

            const distToDest = haversineDistanceMeters(livePos, {
              lat: dest.lat,
              lng: dest.lng,
            });
            if (distToDest <= 30) {
              setArrived(true);
            }
          },
          () => {
            setGpsError(
              isNe
                ? 'प्रत्यक्ष जीपीएस ट्र्याकिङ अस्थायी रूपमा अवरुद्ध भयो।'
                : 'Live GPS tracking interrupted. Route remains visible.'
            );
          },
          { enableHighAccuracy: true, timeout: 12000, maximumAge: 2500 }
        );
      }
    },
    [
      calculateAndShowRoute,
      copy.usingManualSorakhutteMsg,
      isManualStart,
      isNe,
      requestGpsLocation,
      selectedDestination,
      userPos,
    ]
  );

  // Manual start picker on MapLibre map click
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const handleMapClick = (e: maplibregl.MapMouseEvent) => {
      if (
        !manualPickMode &&
        !isManualStart &&
        gpsStatus !== 'denied' &&
        gpsStatus !== 'unavailable'
      ) {
        return;
      }
      const picked = { lat: e.lngLat.lat, lng: e.lngLat.lng };
      setUserPos(picked);
      setIsManualStart(true);
      isManualStartRef.current = true;
      setManualPickMode(false);
      setGpsAccuracy(null);
      setGpsError(null);
      if (isNavigating) {
        calculateAndShowRoute(picked, selectedDestination, false);
      }
    };

    map.on('click', handleMapClick);
    return () => {
      map.off('click', handleMapClick);
    };
  }, [
    calculateAndShowRoute,
    gpsStatus,
    isManualStart,
    isNavigating,
    manualPickMode,
    selectedDestination,
  ]);

  // Auto-start route calculation when launched directly for a site
  useEffect(() => {
    if (!autoStartNavigation || autoStartTriggeredRef.current) return;
    if (userPos || gpsStatus === 'denied' || gpsStatus === 'unavailable') {
      autoStartTriggeredRef.current = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- deferred nav start after GPS resolves
      handleStartNavigation(selectedDestination);
    }
  }, [autoStartNavigation, gpsStatus, handleStartNavigation, selectedDestination, userPos]);

  // Off-route recalculation (>45 m)
  useEffect(() => {
    if (!isNavigating || isManualStart || !userPos || !activeRoute) return;

    const distOffRoute = distanceToPolylineMeters(userPos, activeRoute.coordinates);
    const now = Date.now();
    if (distOffRoute > 45 && now - lastRerouteTimeRef.current > 10000) {
      lastRerouteTimeRef.current = now;
      calculateAndShowRoute(userPos, selectedDestination, true);
    }
  }, [activeRoute, calculateAndShowRoute, isManualStart, isNavigating, selectedDestination, userPos]);

  const remainingDistanceMeters = useMemo(() => {
    if (activeRoute) return activeRoute.distanceMeters;
    if (userPos) {
      return haversineDistanceMeters(userPos, {
        lat: selectedDestination.lat,
        lng: selectedDestination.lng,
      });
    }
    return null;
  }, [activeRoute, selectedDestination, userPos]);

  const destName = isNe ? selectedDestination.nameNe : selectedDestination.name;
  const destAddress = isNe ? selectedDestination.addressNe : selectedDestination.address;
  const destDesc = isNe
    ? selectedDestination.shortDescriptionNe
    : selectedDestination.shortDescription;

  return (
    <div className="relative h-full w-full flex flex-col bg-[#120D0A] text-[#F4EDE2]">
      {/* Top Route Strip & Bilingual Switcher */}
      <div className="z-20 px-4 py-3 bg-[#1A120E] border-b border-[#5A402D] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={onReturnToGame}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2A1E17] hover:bg-[#3A291F] border border-[#6E4F37] text-xs font-semibold text-[#F7EFE2] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#E5B869]" />
            <span>{copy.backToGame}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#251A13] hover:bg-[#35261C] border border-[#C89232]/60 text-xs font-semibold text-[#F7EFE2] transition-colors whitespace-nowrap"
          >
            <Languages className="w-3.5 h-3.5 text-[#D99B38]" />
            <span>{lang === 'en' ? 'NE' : 'EN'}</span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#D5C3AD]">
            <Compass className="w-4 h-4 text-[#D99B38]" />
            <span className="font-semibold text-[#F7EFE2]">{copy.proposedRoute}</span>
          </div>
        </div>

        {/* Exact 4 Main GPS Destinations in Sequence */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {GPS_DESTINATIONS.map((dest, idx) => {
            const active = dest.id === selectedDestId;
            return (
              <React.Fragment key={dest.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDestId(dest.id);
                    setArrived(false);
                    mapInstanceRef.current?.flyTo({
                      center: [dest.lng, dest.lat],
                      zoom: 16,
                      duration: 600,
                    });
                    if (isNavigating && userPos) {
                      calculateAndShowRoute(userPos, dest, false);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${active
                      ? 'bg-[#B83A24] text-[#FAF3E8]'
                      : 'bg-[#251A13] hover:bg-[#35261C] text-[#D8C7B2] border border-[#4E3727]'
                    }`}
                >
                  <span className="font-mono-tabular mr-1">{dest.routeOrder}.</span>
                  {isNe ? dest.shortNameNe : dest.shortName}
                </button>
                {idx < GPS_DESTINATIONS.length - 1 && (
                  <span aria-hidden="true" className="text-[#8C6D4F] text-xs">→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main MapLibre 3D Area */}
      <div className="relative flex-1 min-h-0">
        <div ref={mapContainerRef} className="h-full w-full z-0" />

        <div className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex flex-col sm:flex-row items-start justify-between gap-2.5">
          <div className="pointer-events-auto flex flex-col gap-2 max-w-md">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={requestGpsLocation}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1A120E]/92 hover:bg-[#2A1E17] border border-[#6E4F37] text-xs font-semibold text-[#F4EDE2] shadow-lg whitespace-nowrap"
              >
                <Crosshair className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>
                  {gpsStatus === 'requesting'
                    ? copy.locatingGps
                    : gpsStatus === 'active'
                      ? copy.refreshGps
                      : copy.useMyGps}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setManualPickMode((p) => !p)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold shadow-lg transition-colors whitespace-nowrap ${manualPickMode
                    ? 'bg-[#C89232] text-[#1A120E] border-[#F7E6C4]'
                    : 'bg-[#1A120E]/92 hover:bg-[#2A1E17] text-[#F4EDE2] border-[#6E4F37]'
                  }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{manualPickMode ? copy.clickMapToPlaceStart : copy.setStartOnMap}</span>
              </button>

              <button
                type="button"
                onClick={() => setIs3DPitch((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1A120E]/92 hover:bg-[#2A1E17] border border-[#6E4F37] text-xs font-semibold text-[#E5B869] shadow-lg whitespace-nowrap"
              >
                <Box className="w-3.5 h-3.5" />
                <span>{is3DPitch ? '3D Pitch' : '2D Top'}</span>
              </button>
            </div>

            {gpsAccuracy !== null && !isManualStart && (
              <div className="self-start px-2.5 py-1 rounded-lg bg-[#1A120E]/88 border border-[#5A402D] text-[11px] text-[#C8B29A]">
                {isNe
                  ? `प्रत्यक्ष जीपीएस शुद्धता: ~${Math.round(gpsAccuracy)} मी.`
                  : `Live GPS accuracy: ~${Math.round(gpsAccuracy)} m`}
              </div>
            )}

            {gpsError && (
              <div className="px-3.5 py-2.5 rounded-xl bg-[#2A1B14]/95 border border-[#C89232] text-xs text-[#F5E6CC] shadow-xl flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#E5B869] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p>{gpsError}</p>
                  {!userPos && (
                    <button
                      type="button"
                      onClick={() => {
                        setUserPos({ lat: 27.7176, lng: 85.3112 });
                        setIsManualStart(true);
                        isManualStartRef.current = true;
                        setManualPickMode(false);
                        setGpsError(null);
                      }}
                      className="text-[11px] font-semibold text-[#F7D27A] underline"
                    >
                      {copy.useSorakhutteStart}
                    </button>
                  )}
                </div>
              </div>
            )}

            {rerouteNotice && (
              <div className="px-3.5 py-2 rounded-xl bg-[#8D2C1D] text-[#FAF3E8] text-xs font-semibold shadow-lg flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>{rerouteNotice}</span>
              </div>
            )}

            {arrived && (
              <div className="px-3.5 py-2.5 rounded-xl bg-[#1F4B32] border border-[#7CE39B] text-[#F4FBF6] text-xs font-semibold shadow-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7CE39B]" />
                <span>{copy.arrivedMsg(destName)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom-Left Selected Destination Preview & Turn-by-Turn Pedestrian Panel */}
        <div className="pointer-events-none absolute bottom-4 left-3 right-3 sm:right-auto z-10 w-auto sm:w-[410px] max-h-[60vh] flex flex-col gap-2">
          <div className="pointer-events-auto rounded-2xl bg-[#F5ECDD] text-[#221710] border-2 border-[#A68459] shadow-2xl overflow-hidden flex flex-col max-h-[58vh]">
            <div className="flex items-stretch border-b border-[#D8C6AB]">
              <img
                src={`${PHOTO_BASE_PATH}/${selectedDestination.photoFile}`}
                alt={destName}
                referrerPolicy="no-referrer"
                className="w-28 h-24 object-cover shrink-0 bg-[#271B14]"
              />
              <div className="p-3 flex-1 min-w-0">
                <div className="text-[11px] font-semibold text-[#8D2C1D]">
                  {copy.gpsStopLabel(selectedDestination.routeOrder)}
                </div>
                <h2 className="font-display text-base font-bold text-[#1E130D] leading-tight truncate">
                  {destName}
                </h2>
                <p className="text-[11px] text-[#6B5038] truncate mt-0.5">
                  {destAddress}
                </p>
                <p className="text-xs text-[#38271B] line-clamp-2 mt-1">
                  {destDesc}
                </p>
              </div>
            </div>

            <div className="px-3.5 py-2.5 bg-[#EFE4D1] flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onExploreInformation(selectedDestination.heritageIds[0])}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-[#8D6F4E] text-[#2B1D14] hover:bg-[#E5D6BC] text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Info className="w-3.5 h-3.5 text-[#8D2C1D] shrink-0" />
                <span>{copy.exploreInfo}</span>
              </button>

              {!isNavigating ? (
                <button
                  type="button"
                  onClick={() => handleStartNavigation(selectedDestination)}
                  disabled={routeLoading}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#8D2C1D] hover:bg-[#752316] disabled:opacity-60 text-[#FAF3E8] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  {routeLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Navigation className="w-3.5 h-3.5" />
                  )}
                  <span>{routeLoading ? copy.calculatingRoute : copy.startNavigation}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStopNavigation}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#271B14] hover:bg-[#3A291F] text-[#FAF3E8] text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{copy.stopNavigation}</span>
                </button>
              )}
            </div>

            {routeError && (
              <div className="px-3.5 py-2.5 bg-[#FDECEA] border-t border-[#E5A9A2] text-xs text-[#7D1D14] flex items-center justify-between gap-2">
                <span>{routeError}</span>
                {userPos && (
                  <button
                    type="button"
                    onClick={() => calculateAndShowRoute(userPos, selectedDestination, false)}
                    className="font-semibold underline shrink-0"
                  >
                    {isNe ? 'पुनः प्रयास' : 'Retry'}
                  </button>
                )}
              </div>
            )}

            {activeRoute && (
              <div className="p-3.5 border-t border-[#D8C6AB] overflow-y-auto space-y-2.5 bg-[#FAF4EA]">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[#1E130D]">
                    <Route className="w-4 h-4 text-[#8D2C1D]" />
                    <span className="font-mono-tabular">
                      {remainingDistanceMeters !== null
                        ? formatDistance(remainingDistanceMeters)
                        : '—'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular text-[#274B37]">
                      {formatDuration(activeRoute.durationSeconds)}
                    </span>
                  </div>
                  <span className="text-[10px] font-medium text-[#6B5038]">
                    via {activeRoute.provider}
                  </span>
                </div>

                <div className="text-[11px] text-[#6B5038] -mt-1">
                  {(isNe ? 'सुरुवात:' : 'From:')}{' '}
                  <span className="font-semibold text-[#1E130D]">
                    {isNe ? 'मेरो वर्तमान स्थान' : 'My Current Location'}
                  </span>{' '}
                  → {destName}
                </div>

                <ol className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {activeRoute.steps.map((step, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-start justify-between gap-2 text-xs py-1 border-b border-[#EAE0CE] last:border-b-0"
                    >
                      <span className="text-[#2B1D14]">
                        <span className="font-mono-tabular font-semibold text-[#8D2C1D] mr-1.5">
                          {sIdx + 1}.
                        </span>
                        {translateDirectionInstruction(step.instruction, lang)}
                      </span>
                      {step.distanceMeters > 0 && (
                        <span className="font-mono-tabular text-[11px] text-[#6B5038] shrink-0">
                          {formatDistance(step.distanceMeters)}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
