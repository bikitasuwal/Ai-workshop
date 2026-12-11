"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { Search, X } from "lucide-react";

interface ArchiveFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedLocation: string;
  onLocationChange: (loc: string) => void;
  totalResults: number;
  onClearFilters: () => void;
}

export default function ArchiveFilters({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  totalResults,
  onClearFilters,
}: ArchiveFiltersProps) {
  const { isNepali } = useLanguage();

  const isFiltered = searchQuery.trim() !== "" || selectedLocation !== "all";
  const places = [
    { id: "all", en: "All", ne: "सबै" },
    { id: "22-dhara", en: "22 Dhara (Balaju Baisdhara)", ne: "२२ धारा (बालाजु बाइसधारा)" },
    { id: "siddhi-ganesh", en: "Siddhi Ganesh", ne: "सिद्धि गणेश" },
    { id: "mhepi-ajima", en: "Mhepi Ajima", ne: "म्हेपी अजिमा" },
    { id: "nanak-mantha", en: "Nanak Matha", ne: "नानक मठ" },
    { id: "koncha-dyo", en: "Koncha Dyo", ne: "कोंचा द्यो" },
    { id: "pyatho-ajima", en: "Pyatho Ajima", ne: "प्याठो अजिमा" },
    { id: "ward-16", en: "Ward 16", ne: "वडा १६" },
  ];

  return (
    <div className="space-y-3">
      <div className="rounded-full bg-paper p-1.5 shadow-sm">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-wood/45" aria-hidden>
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label={isNepali ? "खोज्नुहोस्" : "Search stories"}
            placeholder={isNepali ? "कथा वा व्यक्ति खोज्नुहोस्…" : "Search stories…"}
            className="w-full rounded-full border border-transparent bg-transparent py-2.5 pl-11 pr-9 text-sm text-wood placeholder:text-wood/50 focus:border-marigold focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label={isNepali ? "खोज हटाउनुहोस्" : "Clear search"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-wood/50 hover:text-wood"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

      </div>

      <div className="rail -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label={isNepali ? "स्थान" : "Place"}>
        {places.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onLocationChange(p.id)}
            aria-pressed={selectedLocation === p.id}
            className={`min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-semibold transition ${selectedLocation === p.id ? "border-brick bg-brick text-cream" : "border-wood/20 bg-cream text-wood hover:border-brick"}`}
          >
            {isNepali ? p.ne : p.en}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between px-1 text-xs text-wood/60">
        <span>
          {isNepali ? `${totalResults} कथा` : `${totalResults} ${totalResults === 1 ? "story" : "stories"}`}
        </span>
        {isFiltered && (
          <button type="button" onClick={onClearFilters} className="font-semibold text-vermilion hover:underline">
            <span className="inline-flex items-center gap-1">{isNepali ? "फिल्टर हटाउनुहोस्" : "Clear filters"} <X className="h-3.5 w-3.5" aria-hidden /></span>
          </button>
        )}
      </div>
    </div>
  );
}
