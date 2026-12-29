"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpCircle,
  Info,
  Minus,
  Pencil,
  TrendingUp,
} from "lucide-react";
import type { Account, Transaction } from "@/types/banking";
import { formatUsd } from "@/lib/money";
import { TransactionsPanel } from "./TransactionsPanel";
import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

export interface MobileAccountSummaryProps {
  account: Account;
  transactions: readonly Transaction[];
  onBack: () => void;
}

/**
 * Full-width mobile Account Summary view shown when tapping an account card (< md).
 * Features a dedicated white top bar, orange summary header, white action buttons,
 * and the rounded-top Transactions panel with a boxed search field.
 */
export function MobileAccountSummary({
  account,
  transactions,
  onBack,
}: MobileAccountSummaryProps) {
  const { locale, displayPreferences } = useDashboardData();
  const copy = DASHBOARD_COPY[locale];

  return (
    <div className="flex h-full flex-col bg-[#f47b34]">
      {/* Dedicated mobile header */}
      <header className="shrink-0 border-b border-slate-200 bg-white">
        <div className="flex h-[60px] items-center justify-between px-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Accounts"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#374151] transition-colors hover:bg-slate-100 hover:text-[#1c1c1e]"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <h1 className="text-[18px] font-medium text-[#1c1c1e]">
            {copy.accountSummaryTitle}
          </h1>

          <Link
            href={`/dashboard/account-details?account=${account.id}&tab=edit`}
            aria-label="Edit account"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#374151] transition-colors hover:bg-slate-100 hover:text-[#1c1c1e]"
          >
            <Pencil className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Scrollable orange summary header + white Transactions panel */}
      <div className="flex flex-1 flex-col overflow-y-auto bg-[#f47b34]">
        <section aria-label={`${account.name} summary`} className="px-5 pt-5 pb-6 text-[#1c1c1e]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-[16px] font-medium text-[#1c1c1e]">
                {account.name}
              </p>
              {displayPreferences.showMaskedNumbers && (
                <p className="mt-0.5 text-xs font-normal text-[#1c1c1e]/80">
                  {account.accountNumberMasked}
                </p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <Link
                href={`/dashboard/account-details?account=${account.id}&tab=trends`}
                aria-label="Account trends"
                className="text-[#1c1c1e]/85 transition-colors hover:text-[#1c1c1e]"
              >
                <TrendingUp
                  className="h-5 w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={`/dashboard/account-details?account=${account.id}&tab=info`}
                aria-label="Account information"
                className="text-[#1c1c1e]/85 transition-colors hover:text-[#1c1c1e]"
              >
                <Info
                  className="h-5 w-5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="mt-5 flex items-baseline gap-2.5">
            <p className="text-[28px] leading-tight font-bold text-[#1c1c1e] tabular-nums">
              {formatUsd(account.balanceCents)}
            </p>
            <span className="text-sm font-normal text-[#1c1c1e]/85">
              {copy.balanceLabel}
            </span>
          </div>

          {displayPreferences.showAvailableBalance && (
            <div className="mt-1.5 flex items-baseline gap-2">
              <p className="text-[16px] font-bold text-[#1c1c1e] tabular-nums">
                {formatUsd(account.availableBalanceCents)}
              </p>
              <span className="text-sm font-normal text-[#1c1c1e]/85">
                {copy.availableLabel}
              </span>
            </div>
          )}

          <div className="mt-5 flex items-center gap-3">
            <Link
              href={`/dashboard/transfers?from=${account.id}`}
              className="inline-flex h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-medium text-[#b45a28] shadow-xs transition-colors hover:bg-white/90"
            >
              <ArrowUpCircle
                className="h-[18px] w-[18px] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              {copy.transferFrom}
            </Link>
            <Link
              href={`/dashboard/transfers?to=${account.id}`}
              aria-label="Transfer to this account"
              className="inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-lg bg-white text-[#1c1c1e] shadow-xs transition-colors hover:bg-white/90"
            >
              <Minus className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <TransactionsPanel
          transactions={transactions}
          accountId={account.id}
          searchVariant="boxed"
        />
      </div>
    </div>
  );
}
