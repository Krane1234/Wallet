import type { Metadata } from "next";
import { NotificationsPageView } from "@/components/dashboard/NotificationsPageView";

export const metadata: Metadata = {
  title: "Notifications | Solarity CU Digital Banking",
  description: "Review recent account notices and security notifications.",
};

/**
 * Authenticated dashboard – Notifications page.
 */
export default function NotificationsPage() {
  return <NotificationsPageView />;
}
