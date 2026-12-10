"use client";

import { useLanguage } from "@/i18n/LanguageContext";

export default function MuseumEmbed() {
  const { language } = useLanguage();

  return (
    <section className="h-svh pt-[calc(4rem+1px)]">
      <iframe
        key={language}
        src={`/museum/index.html?lang=${language}`}
        title="Ward No. 16 Online Museum"
        className="block h-full w-full border-0"
        allow="autoplay; fullscreen"
      />
    </section>
  );
}
