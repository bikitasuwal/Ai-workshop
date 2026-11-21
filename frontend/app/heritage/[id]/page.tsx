import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SPOTS, spotById } from "@/lib/discover/catalog";
import SpotDetail from "@/components/discover/SpotDetail";

export async function generateStaticParams() {
  return SPOTS.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const s = spotById(id);
  return s ? { title: `${s.name} | Balaju Living Heritage`, description: s.blurb } : { title: "Place not found" };
}

export default async function HeritageDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const spot = spotById(id);
  if (!spot) notFound();
  return <SpotDetail spot={spot} />;
}
