import type { Metadata } from "next";
import { Suspense } from "react";
import PlanView from "./PlanView";

export const metadata: Metadata = { title: "Trip Planner | Balaju Living Heritage" };

export default function Plan() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <PlanView />
    </Suspense>
  );
}
