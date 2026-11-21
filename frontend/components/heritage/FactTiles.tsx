"use client";

import { Reveal } from "@/components/ui";

export type Fact = { value: string; label: string };

/** A row of big-number tiles: the key facts at a glance. */
export default function FactTiles({ facts }: { facts: Fact[] }) {
  return (
    <Reveal>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {facts.map((f) => (
          <li key={f.label} className="wood-frame rounded-2xl bg-cream p-4 text-center sm:p-6">
            <p className="font-display text-3xl text-brick sm:text-4xl">{f.value}</p>
            <p className="mt-1 text-xs leading-snug text-wood/75 sm:text-sm">{f.label}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
