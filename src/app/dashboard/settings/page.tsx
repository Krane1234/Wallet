import { Suspense } from "react";
import type { Metadata } from "next";
import { SettingsPageView } from "@/components/dashboard/SettingsPageView";

export const metadata: Metadata = {
  title: "Settings & eStatements | Solarity CU Digital Banking",
  description: "Manage your profile, security, eStatements, and card controls.",
};

/**
 * Authenticated dashboard – Settings, Security, eStatements & Card Controls.
 */
export default function SettingsPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-[#1c1c1e]" />}>
      <SettingsPageView />
    </Suspense>
  );
}
