"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

// MapLibre is browser-only — never initialise it on the server.
const ExploreMap = dynamic(() => import("@/components/map/ExploreMap").then((m) => m.RealWorldMap), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen w-full items-center justify-center bg-[#120D0A] text-[#F4EDE2]">
      Loading map…
    </div>
  ),
});

export default function MapPage() {
  const { language, setLanguage } = useLanguage();
  const router = useRouter();

  return (
    <div className="h-[100dvh] w-full">
      <ExploreMap
      lang={language}
      onToggleLang={() => setLanguage(language === "en" ? "ne" : "en")}
      initialDestinationId={null}
      onExploreInformation={() => router.push("/places")}
      onReturnToGame={() => router.push("/")}
      />
    </div>
  );
}
