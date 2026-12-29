import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountDetailsPageView } from "@/components/dashboard/AccountDetailsPageView";

export const metadata: Metadata = {
  title: "Account Details | Solarity CU Digital Banking",
  description: "View account details, edit nickname, and inspect activity trends.",
};

/**
 * Authenticated dashboard – Account Details, Edit & Trends page.
 */
export default function AccountDetailsPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-white" />}>
      <AccountDetailsPageView />
    </Suspense>
  );
}
