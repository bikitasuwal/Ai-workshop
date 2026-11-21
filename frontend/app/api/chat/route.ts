import { NextRequest, NextResponse } from "next/server";
import { evidenceMeta, type Evidence } from "@/lib/content";
import { classifyIntent, SCOPE_TEXT } from "@/lib/discover/intent";
import { llmEnabled, llmText } from "@/lib/ai/llm";

import { isNepaliText, retrieveChunks } from "@/lib/ai/knowledge";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const rawMessage = String(body?.message ?? "").trim().slice(0, 500);

    if (!rawMessage) {
      return NextResponse.json({ answer: "Please type a question.", refs: [] }, { status: 400 });
    }

    const siteLang: "en" | "ne" = body?.lang === "ne" ? "ne" : "en";
    const userNepali = isNepaliText(rawMessage) || siteLang === "ne";
    const wantsBilingual = /\b(both languages|bilingual|nepali and english|नेपाली र अंग्रेजी)\b/i.test(rawMessage);

    // Scope check, before retrieval or any model: abuse, off-topic questions and greetings get a short fixed reply.
    const priorUser = (Array.isArray(body?.history) ? body.history : []).filter((h: { role?: string; text?: unknown }) => h?.role === "user" && typeof h.text === "string");
    const hasContext = !!body?.context?.place || priorUser.some((h: { text: string }) => classifyIntent({ text: h.text, hasContext: false }) === "ontopic");
    const intent = classifyIntent({ text: rawMessage, hasContext });
    if (intent === "abuse" || intent === "offtopic" || intent === "greeting") {
      const replyLang: "en" | "ne" = isNepaliText(rawMessage) ? "ne" : siteLang;
      return NextResponse.json({ answer: SCOPE_TEXT[replyLang][intent], refs: [], mode: "scope" });
    }

    // Where the visitor is on the site (sent by the contextual assistant): used to steer retrieval and the prompt.
    const ctx = body?.context ?? {};
    const place = ctx.place === "dhara" || ctx.place === "ajima" ? (ctx.place as "dhara" | "ajima") : null;
    const section = typeof ctx.section === "string" ? ctx.section.slice(0, 40) : "";
    const PLACE_WORDS = { dhara: "22 Dhara Baisdhara spouts", ajima: "Pyatho Ajima Pyah Thwam shrine" } as const;
    const SECTION_WORDS: Record<string, string> = {
      story: "history origin built", thenNow: "history restoration change", facts: "belief tradition", explore: "architecture carving wood stone",
      video: "", food: "offerings samay baji aila", festival: "festival mela lhuti punhi", places: "ward 16 overview",
    };
    const contextWords = [place ? PLACE_WORDS[place] : "", SECTION_WORDS[section] ?? ""].join(" ").trim();
    const history = (Array.isArray(body?.history) ? body.history : [])
      .filter((h: { role?: string; text?: unknown }) => (h?.role === "user" || h?.role === "bot") && typeof h.text === "string")
      .slice(-6)
      .map((h: { role: string; text: string }) => `${h.role === "user" ? "Visitor" : "Guide"}: ${h.text.slice(0, 300)}`)
      .join("\n");

    // 1. Retrieve RAG document passages. A short follow-up ("and who built it?") borrows the place's words.
    const retrieved = retrieveChunks(contextWords ? `${rawMessage} ${contextWords}` : rawMessage, 3);

    const refs = retrieved.map(({ chunk }) => ({
      id: chunk.id,
      title: userNepali ? chunk.topic : chunk.title,
      evidence: chunk.evidence,
      sources: [
        {
          key: `Sec ${chunk.num}`,
          title: chunk.sources || "Ward 16 Cultural Documentation",
          url: "/sources",
        },
      ],
    }));

    const generateLocalAnswer = (): string => {
      if (!retrieved.length) {
        return userNepali
          ? "यस विषयमा हाम्रो डिजिटल अभिलेखमा प्रमाणित विवरण उपलब्ध छैन। प्रमाणित विवरणका लागि स्थानीय गुठी, मेला व्यवस्थापन समिति वा वडा १६ कार्यालयमा सोध्न सक्नुहुन्छ।"
          : "I do not have verified archival information on that topic in our records. For unverified questions, please consult with the local Guthi elders, the festival committee, or the Ward 16 Heritage Office.";
      }

      const top = retrieved[0].chunk;
      const label = evidenceMeta[top.evidence]?.label ?? "Documented";

      if (wantsBilingual) {
        return `[English] (${label}): ${top.en}\n\n[नेपाली] (${label}): ${top.ne}`;
      }

      if (userNepali) {
        return `(${label}) ${top.ne}`;
      }

      return `(${label}) ${top.en}`;
    };

    // 2. Language model (Groq) when a key is set; otherwise, or if it is slow or fails, the archive text itself
    if (llmEnabled()) {
      const passagesContext = retrieved
        .map(
          ({ chunk }) =>
            `[Section ${chunk.num}: ${chunk.title} | Evidence: ${chunk.evidence} | Sources: ${chunk.sources}]\nENGLISH:\n${chunk.en}\nNEPALI:\n${chunk.ne}`
        )
        .join("\n\n---\n\n");

      const systemInstruction = `You are the official Heritage Guide AI for Balaju Ward 16, Kathmandu, specializing in 22 Dhara (Balaju Baisdhara) and Pyatho Ajima.

GROUNDING & RAG INSTRUCTIONS:
1. Answer strictly using ONLY the information provided in the VERIFIED ARCHIVAL PASSAGES below. Never invent outside facts, dates, kings, or folklore.
2. If the user question is not covered in the verified passages, reply courteously that verified archival information is not available for that topic, and suggest consulting local Guthi members or the Ward 16 office.
3. LANGUAGE REQUIREMENT:
   - If the user writes in Nepali (नेपाली), you MUST answer in fluent, respectful, natural Nepali.
   - If the user writes in English, answer in clear, articulate English.
   - If the user asks for both languages or bilingual, provide the response in English followed by Nepali.
4. EVIDENCE DISTINCTION: Always distinguish between documented history, community reports, oral traditions, and religious beliefs.
5. HEALTH/WATER SAFETY: Never claim that 22 Dhara water cures illnesses or is medically proven for skin diseases. Treat this strictly as cultural faith.
6. CULTURAL PRIVACY: Mention that sacred rituals such as Dristi Lekhan (eye-painting by Chitrakar artisans) are esoteric and subject to Guthi restrictions on photography.
7. Keep answers engaging, warm, respectful, and concise (2-4 paragraphs).

VERIFIED ARCHIVAL PASSAGES:
${passagesContext || "No specific passage matched; use archival grounding policy."}`;

      const where = place || section
        ? `The visitor is currently on the ${place === "dhara" ? "22 Dhara" : place === "ajima" ? "Pyatho Ajima" : "site"} page${section ? `, in its "${section}" section` : ""}. Treat vague questions ("this place", "it", "here") as being about that.\n\n`
        : "";
      const prompt = `${where}${history ? `Recent conversation:\n${history}\n\n` : ""}User Question: ${rawMessage}\n\nRespond to the user question using the verified passages provided in the system instruction in ${
        wantsBilingual ? "both English and Nepali" : userNepali ? "Nepali (नेपाली)" : "English"
      }.`;

      const aiAnswer = await llmText(
        [{ role: "system", content: systemInstruction }, { role: "user", content: prompt }],
        { maxTokens: 700 },
      );
      if (aiAnswer) {
        return NextResponse.json({ answer: aiAnswer, refs, mode: "rag-ai" });
      }
    }

    // 3. Fallback: answer directly from the document
    const fallbackAnswer = generateLocalAnswer();
    return NextResponse.json({
      answer: fallbackAnswer,
      refs,
      mode: "rag-document",
    });
  } catch (globalErr) {
    console.error("[Next.js Chat API error]:", globalErr);
    return NextResponse.json({
      answer: "I am having trouble accessing the heritage records right now. Please try again in a moment.",
      refs: [],
      mode: "error-fallback",
    });
  }
}
