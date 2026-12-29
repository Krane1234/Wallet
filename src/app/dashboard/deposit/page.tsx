import type { Metadata } from "next";
import { MobileDepositView } from "@/components/dashboard/MobileDepositView";

export const metadata: Metadata = {
  title: "Deposit a Check | Solarity CU Digital Banking",
  description: "Submit a mobile check deposit to your Solarity CU account.",
};

/**
 * Authenticated dashboard – Mobile Check Deposit page.
 */
export default function DepositPage() {
  return <MobileDepositView />;
}
