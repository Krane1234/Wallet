import { Suspense } from "react";
import type { Metadata } from "next";
import { SelfServicePageView } from "@/components/dashboard/SelfServicePageView";

export const metadata: Metadata = {
  title: "Self-Service | Solarity CU Digital Banking",
  description: "Card controls, stop check payments, checks, and travel notices.",
};

/**
 * Authenticated dashboard – Self-Service page.
 */
export default function SelfServicePage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-white" />}>
      <SelfServicePageView />
    </Suspense>
  );
}
