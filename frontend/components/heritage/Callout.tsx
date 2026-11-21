"use client";

import { Reveal } from "@/components/ui";

/** One striking fact pulled out of the text, in large type. */
export default function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <aside className="relative overflow-hidden rounded-3xl border-l-8 border-marigold bg-teal-deep px-6 py-8 text-cream sm:px-10 sm:py-10">
        <div className="lattice absolute inset-0 opacity-[0.06]" aria-hidden />
        <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-marigold">{label}</p>
        <p className="font-display relative mt-3 text-2xl leading-snug sm:text-3xl">{children}</p>
      </aside>
    </Reveal>
  );
}
