import type { Metadata } from "next";
import { AccountOptionsPageView } from "@/components/dashboard/AccountOptionsPageView";

export const metadata: Metadata = {
  title: "Account Options | Solarity CU Digital Banking",
  description: "Reorder your accounts and update display preferences.",
};

/**
 * Authenticated dashboard – Account Display Options page.
 */
export default function AccountOptionsPage() {
  return <AccountOptionsPageView />;
}
