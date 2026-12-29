import { Suspense } from "react";
import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Accounts | Solarity CU Digital Banking",
  description: "View and manage your Solarity Credit Union accounts.",
};

/**
 * Authenticated dashboard – Accounts view.
 * Shared layout (DashboardLayout) provides demo state and desktop navbar.
 */
export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-[#1c1c1e]" />}>
      <DashboardShell />
    </Suspense>
  );
}
