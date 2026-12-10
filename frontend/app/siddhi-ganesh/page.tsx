import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaceDetailPage from "@/components/heritage/PlaceDetailPage";
import { ADDITIONAL_HERITAGE_SITES } from "@/lib/additionalHeritage";

export const metadata: Metadata = {
  title: "Siddhi Ganesh Temple | Balaju Living Heritage",
  description:
    "Discover the history, religious traditions and community heritage of Siddhi Ganesh Temple.",
};

export default function SiddhiGaneshPage() {
  const site = ADDITIONAL_HERITAGE_SITES.find(
    (item) => item.slug === "siddhi-ganesh"
  );
  if (!site) notFound();

  return <PlaceDetailPage site={site} />;
}
