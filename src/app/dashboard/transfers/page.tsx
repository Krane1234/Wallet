import { Suspense } from "react";
import type { Metadata } from "next";
import { TransfersPageView } from "@/components/dashboard/TransfersPageView";

export const metadata: Metadata = {
  title: "Transfers & Payments | Solarity CU Digital Banking",
  description: "Transfer funds between your Solarity Credit Union accounts.",
};

/**
 * Authenticated dashboard – Transfers & Payments page.
 */
export default function TransfersPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-[#1c1c1e]" />}>
      <TransfersPageView />
    </Suspense>
  );
}
