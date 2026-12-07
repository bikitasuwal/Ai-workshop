import { NextRequest, NextResponse } from "next/server";

/** Proxies a Google Places photo so the API key never reaches the browser. */
export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get("name") ?? "";
  const key = (process.env.GOOGLE_MAPS_API_KEY || "").trim();
  if (!key || !/^places\/[\w-]+\/photos\/[\w-]+$/.test(name)) return new NextResponse(null, { status: 404 });
  const r = await fetch(`https://places.googleapis.com/v1/${name}/media?maxWidthPx=640&key=${key}`, { next: { revalidate: 86400 } });
  if (!r.ok) return new NextResponse(null, { status: 404 });
  return new NextResponse(r.body, {
    headers: { "Content-Type": r.headers.get("Content-Type") ?? "image/jpeg", "Cache-Control": "public, max-age=86400" },
  });
}
