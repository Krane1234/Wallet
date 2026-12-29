"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Info, Pencil, TrendingUp } from "lucide-react";
import { formatApyFromBps, formatUsd } from "@/lib/money";
import { DashboardScenicShell } from "./DashboardScenicShell";
import { useDashboardData } from "./DashboardDataContext";

type AccountDetailsTabId = "info" | "edit" | "trends";

function resolveTab(raw: string | null): AccountDetailsTabId {
  if (raw === "edit" || raw === "trends") return raw;
  return "info";
}

/**
 * Full-page Account Details view connected to Info, Edit (Pencil), and
 * Trends icons on both desktop and mobile Account Summary screens.
 */
export function AccountDetailsPageView() {
  const { accounts, transactions, activeAccountId, renameAccount } =
    useDashboardData();
  const searchParams = useSearchParams();

  const paramAccountId = searchParams.get("account");
  const account =
    accounts.find((a) => a.id === paramAccountId) ??
    accounts.find((a) => a.id === activeAccountId) ??
    accounts[0];

  const [activeTab, setActiveTab] = useState<AccountDetailsTabId>(
    resolveTab(searchParams.get("tab"))
  );
  const [nickname, setNickname] = useState(account?.name ?? "");
  const [renameMessage, setRenameMessage] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);
  const nicknameId = useId();

  if (!account) return null;

  const accountTxns = transactions.filter((t) => t.accountId === account.id);
  const inflowsCents = accountTxns
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amountCents, 0);
  const outflowsCents = accountTxns
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amountCents, 0);
  const netCents = inflowsCents - outflowsCents;

  function handleRenameSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!account) return;
    const result = renameAccount(account.id, nickname);
    if (!result.ok) {
      setRenameMessage({ type: "error", text: result.error });
      return;
    }
    setRenameMessage({
      type: "ok",
      text: "Account nickname updated successfully.",
    });
  }

  return (
    <DashboardScenicShell mobileTitle="Account details" activeMobileTab="accounts">
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <p className="text-xs font-semibold tracking-wider text-[#1c1c1e]/80 uppercase">
              {account.accountNumberMasked}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#1c1c1e]">
              {account.name}
            </h2>
          </div>
        </section>

        <div className="flex-1 rounded-t-2xl bg-white">
          <div className="w-full border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Account detail sections"
              className="mx-auto flex w-full max-w-[1080px] flex-wrap gap-x-1 px-4 sm:px-8 lg:px-10"
            >
              {(
                [
                  { id: "info", label: "Account Info" },
                  { id: "edit", label: "Edit Account" },
                  { id: "trends", label: "Trends" },
                ] as const
              ).map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`cursor-pointer whitespace-nowrap border-b-[3px] px-3 py-3 text-[13px] font-normal transition-colors sm:px-4 sm:py-4 sm:text-[14px] ${
                      isActive
                        ? "border-[#d97736] text-[#c46326]"
                        : "border-transparent text-[#4b5563] hover:text-[#1c1c1e]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1080px] px-5 py-6 sm:px-8 lg:px-10">
            <div className="max-w-[820px]">
              {activeTab === "info" && (
                <div>
                  <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#1c1c1e]">
                    <Info className="h-4 w-4 text-[#c46326]" aria-hidden="true" />
                    <span>Account details</span>
                  </div>
                  <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                    <div className="flex flex-wrap justify-between gap-2 py-3.5">
                      <dt className="font-normal text-[#4b5563]">Account type</dt>
                      <dd className="font-semibold text-[#1c1c1e] capitalize">
                        {account.type}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3.5">
                      <dt className="font-normal text-[#4b5563]">
                        Account number
                      </dt>
                      <dd className="font-semibold text-[#1c1c1e] tabular-nums">
                        {account.accountNumberMasked}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3.5">
                      <dt className="font-normal text-[#4b5563]">
                        Routing number
                      </dt>
                      <dd className="font-semibold text-[#1c1c1e] tabular-nums">
                        325000000
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3.5">
                      <dt className="font-normal text-[#4b5563]">Balance</dt>
                      <dd className="font-semibold text-[#1c1c1e] tabular-nums">
                        {formatUsd(account.balanceCents)}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3.5">
                      <dt className="font-normal text-[#4b5563]">Available</dt>
                      <dd className="font-semibold text-[#1c1c1e] tabular-nums">
                        {formatUsd(account.availableBalanceCents)}
                      </dd>
                    </div>
                    {account.apyBps !== undefined && (
                      <div className="flex flex-wrap justify-between gap-2 py-3.5">
                        <dt className="font-normal text-[#4b5563]">APY</dt>
                        <dd className="font-semibold text-[#1c1c1e] tabular-nums">
                          {formatApyFromBps(account.apyBps)}
                        </dd>
                      </div>
                    )}
                    <div className="flex flex-wrap justify-between gap-2 py-3.5">
                      <dt className="font-normal text-[#4b5563]">Status</dt>
                      <dd className="font-semibold text-emerald-700 capitalize">
                        {account.status}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {activeTab === "edit" && (
                <form onSubmit={handleRenameSubmit} className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1c1c1e]">
                    <Pencil className="h-4 w-4 text-[#c46326]" aria-hidden="true" />
                    <span>Edit account nickname</span>
                  </div>

                  {renameMessage && (
                    <div
                      role={renameMessage.type === "error" ? "alert" : "status"}
                      aria-live="polite"
                      className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-normal ${
                        renameMessage.type === "error"
                          ? "border-red-200 bg-red-50 text-red-800"
                          : "border-emerald-200 bg-emerald-50 text-emerald-800"
                      }`}
                    >
                      {renameMessage.type === "ok" && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{renameMessage.text}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor={nicknameId}
                      className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                    >
                      Display nickname
                    </label>
                    <input
                      id={nicknameId}
                      type="text"
                      maxLength={40}
                      value={nickname}
                      onChange={(e) => {
                        setNickname(e.target.value);
                        setRenameMessage(null);
                      }}
                      className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                    >
                      Save nickname
                    </button>
                    <Link
                      href="/dashboard"
                      className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
                    >
                      Back to Accounts
                    </Link>
                  </div>
                </form>
              )}

              {activeTab === "trends" && (
                <div>
                  <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#1c1c1e]">
                    <TrendingUp
                      className="h-4 w-4 text-[#c46326]"
                      aria-hidden="true"
                    />
                    <span>Recent activity summary ({accountTxns.length} transactions)</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                      <p className="text-xs font-normal text-[#4b5563]">
                        Total money in
                      </p>
                      <p className="mt-1.5 text-xl font-bold text-[#3d7a45] tabular-nums">
                        {formatUsd(inflowsCents, { showSign: true })}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                      <p className="text-xs font-normal text-[#4b5563]">
                        Total money out
                      </p>
                      <p className="mt-1.5 text-xl font-bold text-[#1c1c1e] tabular-nums">
                        {formatUsd(-outflowsCents)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                      <p className="text-xs font-normal text-[#4b5563]">
                        Net activity
                      </p>
                      <p className="mt-1.5 text-xl font-bold text-[#1c1c1e] tabular-nums">
                        {formatUsd(netCents, { showSign: netCents > 0 })}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardScenicShell>
  );
}
