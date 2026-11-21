"use client";

/**
 * Festivals: the festivals tied to this place, shown on the place's own page (there is no separate festival page).
 * Taken from the project's festival calendar (lib/festivalCalendarData.ts): the festivals whose category is this
 * place, plus any that link to this page. Each row shows its recorded date and opens to the description, what
 * happens, and why it matters. Dates are exactly as recorded there; the lunar calendar means they must be confirmed
 * locally, and the section says so. Nothing is invented.
 */

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, MapPin, Plus } from "lucide-react";
import { FESTIVALS_DATA } from "@/lib/festivalCalendarData";
import { useLanguage } from "@/i18n/LanguageContext";
import type { MuseumText } from "@/lib/museum";
import AskNudge from "@/components/chat/AskNudge";

export default function Festivals({ place, title, text }: { place: "dhara" | "ajima"; title: string; text: MuseumText }) {
  const { isNepali, t } = useLanguage();
  const L = (o: { en: string; ne: string }) => (isNepali ? o.ne : o.en);
  // this place's own festivals first, then others that link here
  const list = FESTIVALS_DATA.filter((f) => f.category === place || f.link === `/${place}`).sort((a, b) => Number(b.category === place) - Number(a.category === place));
  const [open, setOpen] = useState<string | null>(null); // all closed at first
  if (!list.length) return null;

  return (
    <section id="festivals" className="relative scroll-mt-16 bg-cream px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <AskNudge id={`${place}-festival`} text={t("nudge.festival", "Curious how the festival is celebrated?")} question={`How is the main festival celebrated at ${title}?`} context={{ place, section: "festival", label: `${title} · ${text.festivals}` }} className="bottom-3 right-4 sm:right-8" />
      <div className="mx-auto max-w-7xl rounded-[1.75rem] bg-paper/70 p-5 sm:p-7">
        <h2 className="font-display text-3xl text-wood">{text.festivals}</h2>
        <p className="mb-4 mt-1 text-xs text-wood/55">{text.festivalNote}</p>

        <div className="grid items-start gap-x-12 lg:grid-cols-2">
          {list.map((f) => {
            const isOpen = open === f.id;
            return (
              <div key={f.id} className="border-b border-wood/10">
                <button type="button" onClick={() => setOpen(isOpen ? null : f.id)} aria-expanded={isOpen} className="flex w-full items-center gap-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold">
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[15px] font-semibold leading-snug transition-colors ${isOpen ? "text-brick" : "text-wood"}`}>{L(f.name)}</span>
                    <span className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-wood/60">
                      <span className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3" aria-hidden />{f.gregorianDate}</span>
                      <span>{L(f.bsDate)}</span>
                    </span>
                  </span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-wood/25 text-wood/70">
                    <Plus className="h-3.5 w-3.5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 230, damping: 28 }} className="overflow-hidden">
                      <div className="space-y-3 pb-4 text-[15px] leading-relaxed text-wood/80">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-teal"><MapPin className="h-3.5 w-3.5" aria-hidden />{L(f.placeName)}</p>
                        <p className="text-justify hyphens-auto">{L(f.description)}</p>
                        {f.rituals.length > 0 && (
                          <div>
                            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-vermilion">{text.whatHappens}</p>
                            <ul className="list-disc space-y-1 pl-5">{f.rituals.map((r, i) => <li key={i}>{L(r)}</li>)}</ul>
                          </div>
                        )}
                        <p className="border-l-2 border-marigold pl-3 text-sm italic text-wood/70">{L(f.significance)}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
