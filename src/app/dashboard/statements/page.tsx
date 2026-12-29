import { Suspense } from "react";
import type { Metadata } from "next";
import { StatementsPageView } from "@/components/dashboard/StatementsPageView";

export const metadata: Metadata = {
  title: "Statements & Documents | Solarity CU Digital Banking",
  description: "View monthly eStatements and year-end information.",
};

/**
 * Authenticated dashboard – eStatements & Year End Information page.
 */
export default function StatementsPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-white" />}>
      <StatementsPageView />
    </Suspense>
  );
}
