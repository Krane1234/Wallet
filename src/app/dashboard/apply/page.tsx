import { Suspense } from "react";
import type { Metadata } from "next";
import { ApplyPageView } from "@/components/dashboard/ApplyPageView";

export const metadata: Metadata = {
  title: "Open & Apply | Solarity CU Digital Banking",
  description: "Explore Solarity Credit Union accounts, loans, and cards.",
};

/**
 * Authenticated dashboard – Open & Apply page.
 */
export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-[#1c1c1e]" />}>
      <ApplyPageView />
    </Suspense>
  );
}
