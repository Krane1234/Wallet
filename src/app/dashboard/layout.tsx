import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import { DashboardDataProvider } from "@/components/dashboard/DashboardDataContext";
import { DashboardNavBar } from "@/components/dashboard/DashboardNavBar";

interface DashboardLayoutProps {
  children: ReactNode;
}

/**
 * Shared protected layout for all /dashboard routes.
 * Verifies the signed HttpOnly session cookie on the server before rendering.
 */
export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);

  if (!session) {
    redirect("/");
  }

  return (
    <DashboardDataProvider>
      <div className="flex h-screen flex-col overflow-hidden bg-[#1c1c1e]">
        {/* Sticky top navigation bar (desktop only) */}
        <header className="relative z-40 hidden shrink-0 lg:block">
          <DashboardNavBar />
        </header>

        {children}
      </div>
    </DashboardDataProvider>
  );
}
