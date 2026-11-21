"use client";

/**
 * StoryFacts: the two-column heart of the page.
 *  - left: the story (summary), the historical background and the cultural significance, as compact rows;
 *  - right: "Did you know?", the documented facts, beliefs and oral traditions, as rows that open in place.
 * One row is open at a time per column, so each column stays short. Every fact keeps the archive's evidence label
 * and its sources (lib/content.ts), so a belief is never shown as proven history.
 */

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { Stamp } from "@/components/ui";
import { byPlace, sources } from "@/lib/content";
import type { HeritageSiteDetail } from "@/lib/heritageDetailData";
import type { MuseumText } from "@/lib/museum";
import { useLanguage } from "@/i18n/LanguageContext";

const SPRING = { type: "spring" as const, stiffness: 230, damping: 28 };

function Row({ index, title, open, onToggle, dark = false, children }: { index?: string; title: string; open: boolean; onToggle: () => void; dark?: boolean; children: React.ReactNode }) {
  return (
    <div className={`border-b ${dark ? "border-wood/10" : "border-wood/10"}`}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold">
        {index && <span className="font-display w-7 shrink-0 text-lg leading-none text-marigold">{index}</span>}
        <span className={`flex-1 text-[15px] font-semibold leading-snug transition-colors ${open ? "text-brick" : "text-wood"}`}>{title}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-wood/25 text-wood/70">
          <Plus className="h-3.5 w-3.5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={SPRING} className="overflow-hidden">
            <div className={`pb-4 ${index ? "pl-10" : ""}`}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-1 mt-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-vermilion first:mt-0">{children}</p>
);

/** Left column: the story, the historical background and the cultural significance. */
export function StoryColumn({ site, isNepali, text }: { site: HeritageSiteDetail; isNepali: boolean; text: MuseumText }) {
  const L = (o: { en: string; ne: string }) => (isNepali ? o.ne : o.en);
  const [leftOpen, setLeftOpen] = useState<string | null>("s0"); // the first cultural-significance row starts open

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <Label>{text.story}</Label>
      <div className="mb-5 h-px w-12 bg-marigold" aria-hidden />
      <p className="text-[17px] leading-[1.7] text-wood/85 text-justify hyphens-auto">{L(site.history.summary)}</p>

      <Label>{text.background}</Label>
      <div className="border-t border-wood/10">
        {site.history.chronicles.map((c, i) => {
          const id = `c${i}`;
          return (
            <Row key={id} title={L(c.heading)} open={leftOpen === id} onToggle={() => setLeftOpen(leftOpen === id ? null : id)}>
              <p className="text-[15px] leading-relaxed text-wood/80 text-justify hyphens-auto">{L(c.text)}</p>
            </Row>
          );
        })}
      </div>

      <Label>{text.significance}</Label>
      <div className="border-t border-wood/10">
        {site.culturalSignificance.map((c, i) => {
          const id = `s${i}`;
          return (
            <Row key={id} title={L(c.title)} open={leftOpen === id} onToggle={() => setLeftOpen(leftOpen === id ? null : id)}>
              <p className="text-[15px] leading-relaxed text-wood/80 text-justify hyphens-auto">{L(c.description)}</p>
            </Row>
          );
        })}
      </div>
    </motion.div>
  );
}

/** "Did you know?": the documented facts, beliefs and oral traditions as rows that open in place. */
export function FactsColumn({ place, text }: { place: "dhara" | "ajima"; text: MuseumText }) {
  const { t } = useLanguage();
  const facts = byPlace(place);
  const [factOpen, setFactOpen] = useState<string | null>(null);

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="rounded-[1.75rem] bg-paper/70 p-5 sm:p-7">
      <h2 className="font-display text-3xl text-wood">{text.didYouKnow}</h2>
      <p className="mb-4 mt-1 text-xs text-wood/55">{text.tapToReveal}</p>
      {/* full width: the rows flow into two columns on larger screens */}
      <div className="grid items-start gap-x-12 sm:grid-cols-2">
        {facts.map((f, i) => (
          <Row key={f.id} index={String(i + 1).padStart(2, "0")} title={t(`facts.${f.id}.title`, f.title)} open={factOpen === f.id} onToggle={() => setFactOpen(factOpen === f.id ? null : f.id)}>
            <div className="space-y-3">
              <Stamp type={f.evidence} size="sm" />
              <p className="text-[15px] leading-relaxed text-wood/85 text-justify hyphens-auto">{t(`facts.${f.id}.text`, f.text)}</p>
              <p className="flex flex-wrap items-center gap-2 text-xs text-wood/55">
                {text.sourcesLabel}
                {f.sources.map((s) => (
                  <a key={s} href={sources[s].url} target="_blank" rel="noreferrer" title={sources[s].title} className="rounded-full border border-teal/40 px-2 py-0.5 font-semibold text-teal hover:bg-teal hover:text-cream">
                    {s}
                  </a>
                ))}
              </p>
            </div>
          </Row>
        ))}
      </div>
    </motion.div>
  );
}
