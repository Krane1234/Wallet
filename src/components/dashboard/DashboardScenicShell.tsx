"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { DashboardMobileTopBar } from "./DashboardMobileTopBar";
import { DashboardMobileBottomNav } from "./DashboardMobileBottomNav";
import type { MobileBottomNavTabId } from "./DashboardMobileBottomNav";

export interface DashboardScenicShellProps {
  mobileTitle: string;
  activeMobileTab: MobileBottomNavTabId;
  children: ReactNode;
}

/**
 * Full-page white shell for /dashboard/* sub-pages.
 * Reserves the scenic lake background exclusively for /dashboard.
 */
export function DashboardScenicShell({
  mobileTitle,
  activeMobileTab,
  children,
}: DashboardScenicShellProps) {
  const router = useRouter();

  function handleSelectTab(tab: MobileBottomNavTabId) {
    if (tab === "accounts") {
      router.push("/dashboard");
    } else if (tab === "menu") {
      router.push("/dashboard?tab=menu");
    } else if (tab === "transfer") {
      router.push("/dashboard/transfers");
    } else if (tab === "deposit") {
      router.push("/dashboard/deposit");
    } else if (tab === "chat") {
      router.push("/dashboard/messages?tab=chat");
    }
  }

  return (
    <div className="flex flex-1 w-full flex-col overflow-hidden bg-white">
      <DashboardMobileTopBar title={mobileTitle} showActions={false} />

      <main className="flex-1 overflow-y-auto bg-white">{children}</main>

      <DashboardMobileBottomNav
        activeId={activeMobileTab}
        onSelectTab={handleSelectTab}
      />
    </div>
  );
}
