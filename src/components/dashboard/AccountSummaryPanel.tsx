"use client";

import Link from "next/link";
import { Info, Pencil, ArrowUpCircle, ArrowDownCircle } from "lucide-react";
import type { Account, Transaction } from "@/types/banking";
import { formatUsd } from "@/lib/money";
import { TransactionsPanel } from "./TransactionsPanel";
import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

interface AccountSummaryPanelProps {
  account: Account;
  transactions: readonly Transaction[];
}

/**
 * Right-hand Account Summary panel containing the orange header card,
 * white transfer buttons, and the rounded-top Transactions panel.
 * Matches the main content area of the design.
 */
export function AccountSummaryPanel({
  account,
  transactions,
}: AccountSummaryPanelProps) {
  const { locale, displayPreferences } = useDashboardData();
  const copy = DASHBOARD_COPY[locale];

  return (
    <div className="flex w-full max-w-[850px] flex-col md:ml-[90px]">
      {/* Panel title row */}
      <div className="mb-3">
        <h2 className="text-xl font-bold text-white drop-shadow-sm">
          {copy.accountSummaryTitle}
        </h2>
      </div>

      {/* Main summary card (orange wrapper creates rounded top corners for TransactionsPanel) */}
      <div className="flex min-h-[560px] flex-col overflow-hidden rounded-xl bg-[#f47b34] shadow-lg">
        {/* Orange account header */}
        <div className="px-6 pt-7 pb-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-baseline gap-2.5">
              <p className="truncate text-sm font-bold tracking-wide text-[#1c1c1e] uppercase">
                {account.name}
              </p>
              {displayPreferences.showMaskedNumbers && (
                <p className="shrink-0 text-sm font-normal text-[#1c1c1e]/80">
                  {account.accountNumberMasked}
                </p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <Link
                href={`/dashboard/account-details?account=${account.id}&tab=info`}
                aria-label="Account information"
                className="text-[#1c1c1e]/85 transition-colors hover:text-[#1c1c1e]"
              >
                <Info className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href={`/dashboard/account-details?account=${account.id}&tab=edit`}
                aria-label="Edit account"
                className="text-[#1c1c1e]/85 transition-colors hover:text-[#1c1c1e]"
              >
                <Pencil className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Balance row */}
          <div className="mb-6 flex items-start gap-20 sm:gap-36">
            <div>
              <p className="mb-1 text-xs font-normal text-[#1c1c1e]/85">
                {copy.balanceLabel}
              </p>
              <p className="text-[28px] leading-tight font-bold text-[#1c1c1e] tabular-nums">
                {formatUsd(account.balanceCents)}
              </p>
            </div>
            {displayPreferences.showAvailableBalance && (
              <div>
                <p className="mb-1 text-xs font-normal text-[#1c1c1e]/85">
                  {copy.availableLabel}
                </p>
                <p className="text-[28px] leading-tight font-normal text-[#1c1c1e] tabular-nums">
                  {formatUsd(account.availableBalanceCents)}
                </p>
              </div>
            )}
          </div>

          {/* Transfer buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/dashboard/transfers?from=${account.id}`}
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#b45a28] shadow-xs transition-colors hover:bg-white/90"
            >
              <ArrowUpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {copy.transferFrom}
            </Link>
            <Link
              href={`/dashboard/transfers?to=${account.id}`}
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#b45a28] shadow-xs transition-colors hover:bg-white/90"
            >
              <ArrowDownCircle
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              {copy.transferTo}
            </Link>
          </div>
        </div>

        {/* Transactions section */}
        <TransactionsPanel
          transactions={transactions}
          accountId={account.id}
        />
      </div>
    </div>
  );
}
