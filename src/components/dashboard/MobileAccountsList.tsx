"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Briefcase, ChevronUp, CreditCard, Equal, PiggyBank, Wallet } from "lucide-react";
import type { Account } from "@/types/banking";
import { formatUsd } from "@/lib/money";
import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

export interface MobileAccountsListProps {
  accounts: readonly Account[];
  onSelectAccount: (id: string) => void;
}

const ICON_MAP: Record<Account["type"], ReactNode> = {
  savings: (
    <PiggyBank className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
  ),
  checking: (
    <Wallet className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
  ),
  business: (
    <Briefcase className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
  ),
  credit: (
    <CreditCard className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
  ),
};

const SHARE_CODE_MAP: Record<Account["type"], string> = {
  savings: "S:01",
  checking: "S:11",
  business: "B:01",
  credit: "C:01",
};

/**
 * Mobile-only stacked Accounts list floating over the dashboard background photo.
 * Tapping an account card opens that account's summary view on small screens.
 */
export function MobileAccountsList({
  accounts,
  onSelectAccount,
}: MobileAccountsListProps) {
  const { locale, displayPreferences } = useDashboardData();
  const copy = DASHBOARD_COPY[locale];
  const [isExpanded, setIsExpanded] = useState(true);
  const totalCents = accounts.reduce((sum, a) => sum + a.balanceCents, 0);

  return (
    <section aria-label="Accounts list" className="w-full pt-5 pb-6">
      {/* Collapsible group header */}
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        aria-controls="mobile-ungrouped-accounts-list"
        className="mb-3.5 flex w-full cursor-pointer items-center justify-between px-4 py-1 text-left"
      >
        <span className="text-[15px] font-normal text-white drop-shadow-sm">
          {copy.ungroupedAccounts}
        </span>
        <span className="flex items-center gap-3">
          <span className="text-[15px] font-medium text-white tabular-nums drop-shadow-sm">
            {formatUsd(totalCents)}
          </span>
          <ChevronUp
            className={`h-5 w-5 text-white transition-transform duration-200 drop-shadow-sm ${
              isExpanded ? "" : "rotate-180"
            }`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </span>
      </button>

      {/* Stacked white account cards */}
      {isExpanded && (
        <ul
          id="mobile-ungrouped-accounts-list"
          role="list"
          className="space-y-3.5 px-4"
        >
          {accounts.map((account) => (
            <li key={account.id}>
              <button
                type="button"
                onClick={() => onSelectAccount(account.id)}
                className="w-full cursor-pointer rounded-xl bg-white px-5 py-4 text-left shadow-md transition-colors hover:bg-slate-50"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="shrink-0 text-brand-orange">
                      {ICON_MAP[account.type]}
                    </span>
                    <p className="truncate text-[15px] font-semibold tracking-wide text-brand-orange uppercase">
                      {account.name}
                    </p>
                  </div>
                  {displayPreferences.showMaskedNumbers && (
                    <p className="shrink-0 text-sm font-normal text-[#4b5563]">
                      {account.accountNumberMasked}
                    </p>
                  )}
                </div>

                <div className="mt-3 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[20px] leading-tight font-bold text-[#1c1c1e] tabular-nums">
                      {formatUsd(account.balanceCents)}
                    </p>
                    {displayPreferences.showAvailableBalance && (
                      <p className="mt-1 text-sm font-normal text-[#4b5563] tabular-nums">
                        {formatUsd(account.availableBalanceCents)}{" "}
                        {copy.availableLabel}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5 text-[#4b5563]">
                    <span className="text-xs font-normal">
                      {SHARE_CODE_MAP[account.type]}
                    </span>
                    <Equal
                      className="h-5 w-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
