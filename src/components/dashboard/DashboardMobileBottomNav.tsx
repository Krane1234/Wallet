"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowUpDown, Camera, MessagesSquare, Wallet } from "lucide-react";
import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

export type MobileBottomNavTabId =
  | "accounts"
  | "transfer"
  | "chat"
  | "deposit"
  | "menu";

interface MobileBottomNavItem {
  id: MobileBottomNavTabId;
  label: string;
  icon: ReactNode;
}

const NAV_ITEMS: readonly MobileBottomNavItem[] = [
  {
    id: "accounts",
    label: "Accounts",
    icon: <Wallet className="h-[21px] w-[21px]" strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "transfer",
    label: "Transfer",
    icon: <ArrowUpDown className="h-[21px] w-[21px]" strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "chat",
    label: "Chat",
    icon: <MessagesSquare className="h-[21px] w-[21px]" strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "deposit",
    label: "Deposit",
    icon: <Camera className="h-[21px] w-[21px]" strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "menu",
    label: "Menu",
    icon: (
      <svg
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-[21px] w-[21px]"
        aria-hidden="true"
      >
        <circle cx="6" cy="6" r="2" />
        <circle cx="14" cy="6" r="2" />
        <circle cx="6" cy="14" r="2" />
        <circle cx="14" cy="14" r="2" />
      </svg>
    ),
  },
];

export interface DashboardMobileBottomNavProps {
  initialActiveId?: MobileBottomNavTabId;
  activeId?: MobileBottomNavTabId;
  onSelectTab?: (id: MobileBottomNavTabId) => void;
}

/**
 * Fixed bottom navigation bar shown on mobile/tablet dashboard views (< lg).
 * Replaces the top desktop navigation bar on smaller screens.
 */
export function DashboardMobileBottomNav({
  initialActiveId = "accounts",
  activeId: controlledActiveId,
  onSelectTab,
}: DashboardMobileBottomNavProps) {
  const { locale } = useDashboardData();
  const copy = DASHBOARD_COPY[locale];
  const [internalActiveId, setInternalActiveId] =
    useState<MobileBottomNavTabId>(initialActiveId);
  const activeId = controlledActiveId ?? internalActiveId;
  const tabLabels: Record<MobileBottomNavTabId, string> = copy.mobileNav;

  function handleSelect(id: MobileBottomNavTabId) {
    if (onSelectTab) {
      onSelectTab(id);
    } else {
      setInternalActiveId(id);
    }
  }

  return (
    <nav
      aria-label="Mobile dashboard navigation"
      className="shrink-0 border-t border-slate-200 bg-white lg:hidden"
    >
      <div className="grid h-[68px] grid-cols-5 items-center">
        {NAV_ITEMS.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelect(tab.id)}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-full cursor-pointer flex-col items-center justify-center gap-1 transition-colors ${
                isActive
                  ? "text-[#c46326]"
                  : "text-[#4b5563] hover:text-[#1c1c1e]"
              }`}
            >
              {tab.icon}
              <span className="text-[11px] leading-none font-medium">
                {tabLabels[tab.id]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
