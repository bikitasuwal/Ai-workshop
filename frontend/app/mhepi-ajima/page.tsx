import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaceDetailPage from "@/components/heritage/PlaceDetailPage";
import { ADDITIONAL_HERITAGE_SITES } from "@/lib/additionalHeritage";

export const metadata: Metadata = {
  title: "Mhepi Ajima | Balaju Living Heritage",
  description:
    "Discover the history, Buddhist and Hindu traditions, legends and living heritage of Mhepi Ajima.",
};

export default function MhepiAjimaPage() {
  const site = ADDITIONAL_HERITAGE_SITES.find(
    (item) => item.slug === "mhepi-ajima"
  );
  if (!site) notFound();

  return <PlaceDetailPage site={site} />;
}
