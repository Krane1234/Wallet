import type { ReactNode } from "react";
import { DashboardAuthGuard } from "@/components/dashboard/DashboardAuthGuard";
import { DashboardDataProvider } from "@/components/dashboard/DashboardDataContext";
import { DashboardNavBar } from "@/components/dashboard/DashboardNavBar";

interface DashboardLayoutProps {
  children: ReactNode;
}

/**
 * Shared protected layout for all /dashboard routes.
 * Uses a client-side session guard so the app builds cleanly as a static export for GitHub Pages.
 */
export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <DashboardAuthGuard>
      <DashboardDataProvider>
        <div className="flex h-screen flex-col overflow-hidden bg-[#1c1c1e]">
          {/* Sticky top navigation bar (desktop only) */}
          <header className="relative z-40 hidden shrink-0 lg:block">
            <DashboardNavBar />
          </header>

          {children}
        </div>
      </DashboardDataProvider>
    </DashboardAuthGuard>
  );
}
