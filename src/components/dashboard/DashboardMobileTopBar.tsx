"use client";

import Link from "next/link";
import { Bell, SlidersHorizontal } from "lucide-react";

export interface DashboardMobileTopBarProps {
  title?: string;
  showActions?: boolean;
}

/**
 * Compact white top header bar shown on mobile/tablet dashboard views (< lg).
 * Displays notifications and display options when showActions is true.
 */
export function DashboardMobileTopBar({
  title = "Accounts",
  showActions = true,
}: DashboardMobileTopBarProps) {
  return (
    <header className="relative z-40 shrink-0 border-b border-slate-200 bg-white lg:hidden">
      <div
        className={`flex h-[60px] items-center px-4 ${
          showActions ? "justify-between" : "justify-center"
        }`}
      >
        {showActions && (
          <Link
            href="/dashboard/notifications"
            aria-label="Notifications"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#374151] transition-colors hover:bg-slate-100 hover:text-[#1c1c1e]"
          >
            <Bell className="h-[21px] w-[21px]" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        )}

        <h1 className="text-[18px] font-medium text-[#1c1c1e]">{title}</h1>

        {showActions && (
          <Link
            href="/dashboard/account-options"
            aria-label="Account display options"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#374151] transition-colors hover:bg-slate-100 hover:text-[#1c1c1e]"
          >
            <SlidersHorizontal
              className="h-[21px] w-[21px]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </header>
  );
}
