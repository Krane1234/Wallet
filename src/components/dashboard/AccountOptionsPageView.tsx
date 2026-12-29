"use client";

import Link from "next/link";
import { ArrowDown, ArrowUp, Pencil } from "lucide-react";
import { formatUsd } from "@/lib/money";
import { DashboardScenicShell } from "./DashboardScenicShell";
import { useDashboardData } from "./DashboardDataContext";

function ToggleRow({
  label,
  description,
  checked,
  onToggle,
}: {
  label: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-semibold text-[#1c1c1e]">{label}</p>
        <p className="mt-0.5 text-xs font-normal text-[#4b5563]">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
          checked ? "bg-[#f47b34]" : "bg-slate-300"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

/**
 * Full-page Account Display Options view linked to the Sliders icon on
 * mobile and desktop Accounts headers.
 */
export function AccountOptionsPageView() {
  const {
    accounts,
    moveAccount,
    displayPreferences,
    toggleDisplayPreference,
  } = useDashboardData();
  const { showAvailableBalance, showMaskedNumbers } = displayPreferences;

  return (
    <DashboardScenicShell
      mobileTitle="Account options"
      activeMobileTab="accounts"
    >
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <h2 className="text-2xl font-bold text-[#1c1c1e]">
              Account Display Options
            </h2>
            <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
              Reorder your accounts, edit nicknames, or adjust how balances
              appear.
            </p>
          </div>
        </section>

        <div className="flex-1 rounded-t-2xl bg-white">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <div className="max-w-[820px] space-y-8">
              {/* Account order */}
              <section aria-labelledby="account-order-heading">
                <h3
                  id="account-order-heading"
                  className="text-base font-bold text-[#1c1c1e]"
                >
                  Account order
                </h3>
                <p className="mt-1 text-xs font-normal text-[#4b5563]">
                  Use the arrows to move accounts up or down in your sidebar and
                  mobile list.
                </p>

                <ul className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                  {accounts.map((account, index) => {
                    const isFirst = index === 0;
                    const isLast = index === accounts.length - 1;
                    return (
                      <li
                        key={account.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-4"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#1c1c1e]">
                            {account.name}
                          </p>
                          <p className="mt-0.5 text-xs font-normal text-[#4b5563] tabular-nums">
                            {showMaskedNumbers
                              ? `${account.accountNumberMasked} · `
                              : ""}
                            {formatUsd(account.balanceCents)}
                            {showAvailableBalance
                              ? ` (${formatUsd(account.availableBalanceCents)} available)`
                              : ""}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            disabled={isFirst}
                            onClick={() => moveAccount(account.id, "up")}
                            aria-label={`Move ${account.name} up`}
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-[#374151] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <ArrowUp className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            disabled={isLast}
                            onClick={() => moveAccount(account.id, "down")}
                            aria-label={`Move ${account.name} down`}
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-[#374151] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <ArrowDown className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <Link
                            href={`/dashboard/account-details?account=${account.id}&tab=edit`}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Edit
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Display preferences */}
              <section aria-labelledby="display-prefs-heading">
                <h3
                  id="display-prefs-heading"
                  className="text-base font-bold text-[#1c1c1e]"
                >
                  Display preferences
                </h3>
                <div className="mt-2 divide-y divide-slate-200 border-t border-b border-slate-200">
                  <ToggleRow
                    label="Show available balance"
                    description="Include available funds beneath the current balance."
                    checked={showAvailableBalance}
                    onToggle={() =>
                      toggleDisplayPreference("showAvailableBalance")
                    }
                  />
                  <ToggleRow
                    label="Show masked account numbers"
                    description="Display suffixes such as ••••4821 beside account names."
                    checked={showMaskedNumbers}
                    onToggle={() =>
                      toggleDisplayPreference("showMaskedNumbers")
                    }
                  />
                </div>
              </section>

              <div className="pt-1">
                <Link
                  href="/dashboard"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                >
                  Back to Accounts
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardScenicShell>
  );
}
