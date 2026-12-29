"use client";

import { Briefcase, CreditCard, Equal, PiggyBank, Wallet } from "lucide-react";
import type { Account } from "@/types/banking";
import { formatUsd } from "@/lib/money";
import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

interface AccountSidebarItemProps {
  account: Account;
  isActive: boolean;
  onClick: (id: string) => void;
}

const ICON_MAP: Record<Account["type"], React.ReactNode> = {
  savings: <PiggyBank className="h-4 w-4" aria-hidden="true" />,
  checking: <Wallet className="h-4 w-4" aria-hidden="true" />,
  business: <Briefcase className="h-4 w-4" aria-hidden="true" />,
  credit: <CreditCard className="h-4 w-4" aria-hidden="true" />,
};

/**
 * Single account card in the left-hand accounts sidebar.
 * Active card uses brand orange; inactive cards use white over the background.
 */
export function AccountSidebarItem({
  account,
  isActive,
  onClick,
}: AccountSidebarItemProps) {
  const { locale, displayPreferences } = useDashboardData();
  const copy = DASHBOARD_COPY[locale];
  const icon = ICON_MAP[account.type];

  return (
    <button
      type="button"
      onClick={() => onClick(account.id)}
      aria-pressed={isActive}
      className={`w-full cursor-pointer rounded-lg px-4 py-3.5 text-left transition-colors ${
        isActive
          ? "bg-[#f47b34] text-white shadow-md"
          : "bg-white text-text-primary shadow-md hover:bg-slate-50"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`shrink-0 ${
              isActive ? "text-white" : "text-[#f47b34]"
            }`}
          >
            {icon}
          </span>
          <p
            className={`truncate text-xs font-bold tracking-wide uppercase ${
              isActive ? "text-white" : "text-[#f47b34]"
            }`}
          >
            {account.name}
          </p>
        </div>
        {displayPreferences.showMaskedNumbers && (
          <p
            className={`shrink-0 text-xs ${
              isActive ? "text-white/90" : "text-text-secondary"
            }`}
          >
            {account.accountNumberMasked}
          </p>
        )}
      </div>

      <div className="mt-2.5 flex items-end justify-between gap-2">
        <div>
          <p
            className={`text-base font-bold tabular-nums ${
              isActive ? "text-white" : "text-text-primary"
            }`}
          >
            {formatUsd(account.balanceCents)}
          </p>
          {displayPreferences.showAvailableBalance && (
            <p
              className={`text-xs tabular-nums ${
                isActive ? "text-white/85" : "text-text-secondary"
              }`}
            >
              {formatUsd(account.availableBalanceCents)} {copy.availableLabel}
            </p>
          )}
        </div>
        <Equal
          className={`h-4 w-4 shrink-0 ${
            isActive ? "text-white/80" : "text-text-secondary"
          }`}
          aria-hidden="true"
        />
      </div>
    </button>
  );
}
