"use client";

/**
 * components/discover/GoogleEmbed.tsx: a Google Maps iframe for a place or a multi-stop route.
 * Uses NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY when set (a Maps Embed API key restricted to this site's
 * domain, which is how Google intends embed keys to be used; it is separate from the server-only
 * GOOGLE_MAPS_API_KEY). Without it, Google's keyless embed is used.
 */

import { mapsEmbedUrl, type LL } from "@/lib/discover/geo";

export default function GoogleEmbed({ place, stops, query, className = "h-[360px]", title }: { place?: LL; stops?: LL[]; query?: string; className?: string; title: string }) {
  const src = mapsEmbedUrl({ place, stops, query, key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY });
  return (
    <iframe
      title={title}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={`w-full rounded-3xl border border-wood/10 bg-paper shadow-sm ${className}`}
    />
  );
}
