import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { INITIAL_APPROVED_STORIES } from "@/lib/communityStories";
import StoryPageView from "./StoryPageView";

export async function generateStaticParams() {
  return INITIAL_APPROVED_STORIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = INITIAL_APPROVED_STORIES.find((s) => s.slug === slug || s.id === slug);
  if (!story) return { title: "Story Not Found" };

  return {
    title: `${story.title.en} | Balaju Living Heritage`,
    description: story.summary.en,
  };
}

export default function StoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-hidden />}>
      <StoryContent params={params} />
    </Suspense>
  );
}

async function StoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = INITIAL_APPROVED_STORIES.find((s) => s.slug === slug || s.id === slug);

  if (!story) {
    notFound();
  }

  return <StoryPageView story={story} />;
}
