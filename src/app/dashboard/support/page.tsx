import type { Metadata } from "next";
import { SupportPageView } from "@/components/dashboard/SupportPageView";

export const metadata: Metadata = {
  title: "Support | Solarity CU Digital Banking",
  description: "Contact Solarity Credit Union and browse helpful FAQs.",
};

/**
 * Authenticated dashboard – Support page.
 */
export default function SupportPage() {
  return <SupportPageView />;
}
