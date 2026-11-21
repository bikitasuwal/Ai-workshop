import { NextRequest, NextResponse } from "next/server";
import { spotById } from "@/lib/discover/catalog";

/**
 * GET /api/spots/media?ids=swayambhunath,boudhanath
 * Real photo + summary for catalog spots. Balaju sites use the archive's own photographs;
 * reference sites are looked up on Wikipedia (CC BY-SA text, Commons images) and cached for a day.
 */
export type SpotMedia = { image?: string; extract?: string; credit?: string; sourceUrl?: string };

async function wiki(title: string): Promise<SpotMedia> {
  try {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`, {
      headers: { "User-Agent": "BalajuHeritageSite/1.0 (community heritage archive)" },
      next: { revalidate: 86400 },
    });
    if (!r.ok) return {};
    const j = await r.json();
    return {
      image: j.thumbnail?.source?.replace(/\/\d+px-/, "/960px-") ?? j.originalimage?.source,
      extract: j.extract,
      credit: "Wikipedia",
      sourceUrl: j.content_urls?.desktop?.page,
    };
  } catch {
    return {};
  }
}

export async function GET(req: NextRequest) {
  const ids = (req.nextUrl.searchParams.get("ids") ?? "").split(",").map((s) => s.trim()).filter(Boolean).slice(0, 20);
  const out: Record<string, SpotMedia> = {};
  await Promise.all(
    ids.map(async (id) => {
      const s = spotById(id);
      if (!s) return;
      out[id] = s.photo ? { image: s.photo, credit: "Balaju Living Heritage archive" } : s.wiki ? await wiki(s.wiki) : {};
    }),
  );
  return NextResponse.json(out, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
}
