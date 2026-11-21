import { NextRequest, NextResponse } from "next/server";
import { answer, type ChatTurn } from "@/lib/discover/assistant";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const messages: ChatTurn[] = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m: ChatTurn) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m: ChatTurn) => ({ role: m.role, content: m.content.slice(0, 600) }))
    .slice(-12);
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Send a question." }, { status: 400 });
  }
  const lat = Number(body?.location?.lat);
  const lng = Number(body?.location?.lng);
  const location = Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null;
  const spotIds = Array.isArray(body?.context?.spotIds) ? body.context.spotIds.filter((s: unknown) => typeof s === "string").slice(0, 8) : [];

  try {
    const lang = body?.lang === "ne" ? "ne" : "en";
    return NextResponse.json(await answer({ messages, location, context: { spotIds }, lang }));
  } catch (e) {
    console.error("[assistant]", e);
    return NextResponse.json({ error: "The guide is unavailable right now." }, { status: 500 });
  }
}
