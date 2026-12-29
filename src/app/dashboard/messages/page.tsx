import { Suspense } from "react";
import type { Metadata } from "next";
import { MessagesPageView } from "@/components/dashboard/MessagesPageView";

export const metadata: Metadata = {
  title: "Messages & Alerts | Solarity CU Digital Banking",
  description: "View notices, manage alert preferences, and chat with support.",
};

/**
 * Authenticated dashboard – Messages, Alerts & Live Chat page.
 */
export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-[#1c1c1e]" />}>
      <MessagesPageView />
    </Suspense>
  );
}
