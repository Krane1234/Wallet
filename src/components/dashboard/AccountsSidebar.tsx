"use client";

import Link from "next/link";
import { ChevronUp, SlidersHorizontal } from "lucide-react";
import type { Account } from "@/types/banking";
import { formatUsd } from "@/lib/money";
import { AccountSidebarItem } from "./AccountSidebarItem";
import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

interface AccountsSidebarProps {
  accounts: readonly Account[];
  activeAccountId: string;
  onSelectAccount: (id: string) => void;
}

/**
 * Left-hand transparent sidebar floating over the dashboard background photo.
 * Matches the "Ungrouped Accounts" section from the design.
 */
export function AccountsSidebar({
  accounts,
  activeAccountId,
  onSelectAccount,
}: AccountsSidebarProps) {
  const { locale } = useDashboardData();
  const copy = DASHBOARD_COPY[locale];
  const totalCents = accounts.reduce((sum, a) => sum + a.balanceCents, 0);

  return (
    <aside
      aria-label="Accounts list"
      className="flex w-full flex-col bg-transparent pt-6 lg:pt-8"
    >
      {/* Header */}
      <div className="mb-3 px-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white drop-shadow-sm">
            {copy.accountsTitle}
          </h2>
          <Link
            href="/dashboard/account-options"
            aria-label="Account display options"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-white/90 transition-colors hover:bg-white/10 hover:text-white"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Ungrouped group header */}
      <div className="flex items-center justify-between px-4 py-2">
        <span className="text-xs font-medium text-white/95 drop-shadow-sm">
          {copy.ungroupedAccounts}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-white tabular-nums drop-shadow-sm">
            {formatUsd(totalCents)}
          </span>
          <ChevronUp
            className="h-3.5 w-3.5 text-white/90"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Account rows */}
      <ul className="flex-1 space-y-3 px-4 pb-4" role="list">
        {accounts.map((account) => (
          <li key={account.id}>
            <AccountSidebarItem
              account={account}
              isActive={account.id === activeAccountId}
              onClick={onSelectAccount}
            />
          </li>
        ))}
      </ul>
    </aside>
  );
}
