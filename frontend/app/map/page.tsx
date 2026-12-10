"use client";

import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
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

function MapView() {
  const { language, setLanguage } = useLanguage();
  const router = useRouter();
  const dest = useSearchParams().get("dest");

  return (
    <div className="h-[100dvh] w-full">
      <ExploreMap
      lang={language}
      onToggleLang={() => setLanguage(language === "en" ? "ne" : "en")}
      initialDestinationId={dest}
      onExploreInformation={() => router.push("/places")}
      onReturnToGame={() => router.push("/")}
      />
    </div>
  );
}

export default function MapPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-[100dvh] w-full items-center justify-center bg-[#120D0A] text-[#F4EDE2]">
          Loading map…
        </div>
      }
    >
      <MapView />
    </Suspense>
  );
}
