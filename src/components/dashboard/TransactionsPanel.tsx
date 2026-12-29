"use client";

import { useState } from "react";
import { Search, Printer, Download, X } from "lucide-react";
import type { Transaction } from "@/types/banking";
import { TransactionRow } from "./TransactionRow";
import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

interface TransactionsPanelProps {
  transactions: readonly Transaction[];
  accountId: string;
  searchVariant?: "underline" | "boxed";
}

type Tab = "history" | "upcoming";

/**
 * Transactions section with History / Upcoming tabs and a search field.
 * Supports an underline search bar (desktop) or boxed search bar (mobile).
 */
export function TransactionsPanel({
  transactions,
  accountId,
  searchVariant = "underline",
}: TransactionsPanelProps) {
  const { locale } = useDashboardData();
  const copy = DASHBOARD_COPY[locale];
  const [activeTab, setActiveTab] = useState<Tab>("history");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "credit" | "debit">(
    "all"
  );
  const [rangeDays, setRangeDays] = useState<30 | 90 | 365>(30);

  const accountTxns = transactions.filter((t) => t.accountId === accountId);

  const cutoffMs = Date.now() - rangeDays * 24 * 60 * 60 * 1000;
  const filteredByControls = accountTxns.filter((t) => {
    const matchesType = typeFilter === "all" || t.type === typeFilter;
    const occurredMs = Date.parse(t.occurredAt);
    const matchesDate =
      rangeDays === 365 || Number.isNaN(occurredMs) || occurredMs >= cutoffMs;
    return matchesType && matchesDate;
  });

  const filtered =
    query.trim().length > 0
      ? filteredByControls.filter(
          (t) =>
            t.description.toLowerCase().includes(query.toLowerCase()) ||
            t.merchant.toLowerCase().includes(query.toLowerCase())
        )
      : filteredByControls;

  const typeFilterLabel =
    typeFilter === "all"
      ? "All"
      : typeFilter === "credit"
        ? "Deposits"
        : "Withdrawals";
  const rangeLabel =
    rangeDays === 30
      ? "last 30 days"
      : rangeDays === 90
        ? "last 90 days"
        : "all time";

  function handleCycleTypeFilter() {
    setTypeFilter((prev) =>
      prev === "all" ? "credit" : prev === "credit" ? "debit" : "all"
    );
  }

  function handleCycleRange() {
    setRangeDays((prev) => (prev === 30 ? 90 : prev === 90 ? 365 : 30));
  }

  function handleDownloadCsv() {
    const escapeCell = (value: string) =>
      `"${value.replaceAll('"', '""')}"`;
    const rows = [
      ["Date", "Description", "Merchant", "Type", "Status", "Amount (USD)"],
      ...filtered.map((t) => {
        const signed = (t.type === "credit" ? t.amountCents : -t.amountCents) / 100;
        return [
          t.occurredAt.slice(0, 10),
          t.description,
          t.merchant,
          t.type,
          t.status,
          signed.toFixed(2),
        ];
      }),
    ];
    const csv = rows.map((row) => row.map(escapeCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `solarity-transactions-${accountId}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex-1 rounded-t-2xl md:rounded-b-xl bg-surface-card">
      {/* Panel header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-4 md:px-7 md:pt-7 md:pb-5">
        <h3 className="text-[19px] font-medium text-[#1c1c1e]">
          {copy.transactionsTitle}
        </h3>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print transactions"
            className="cursor-pointer text-[#22252A] transition-colors hover:text-[#1c1c1e]"
          >
            <Printer className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleDownloadCsv}
            aria-label="Download transactions"
            className="cursor-pointer text-[#22252A] transition-colors hover:text-[#1c1c1e]"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Transaction period"
        className="mx-5 flex border-b border-slate-200 md:mx-7"
      >
        {(["history", "upcoming"] as Tab[]).map((tab) => (
          <button
            key={tab}
            role="tab"
            type="button"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`cursor-pointer border-b-[3px] px-4 pb-3 text-[15px] font-normal transition-colors capitalize ${
              activeTab === tab
                ? "border-[#d97736] text-[#c46326]"
                : "border-transparent text-[#4b5563] hover:text-[#1c1c1e]"
            }`}
          >
            {tab === "history" ? copy.historyTab : copy.upcomingTab}
          </button>
        ))}
      </div>

      {/* Period label */}
      <div className="px-5 pt-5 pb-4 md:px-7 md:pt-7 md:pb-6">
        <p className="text-[15px] font-normal text-[#1c1c1e]">
          <button
            type="button"
            onClick={handleCycleTypeFilter}
            className="cursor-pointer font-normal text-[#c46326] underline decoration-[#c46326] underline-offset-4 transition-colors hover:text-brand-orange"
          >
            {typeFilterLabel}
          </button>
          {" transactions for "}
          <button
            type="button"
            onClick={handleCycleRange}
            className="cursor-pointer font-normal text-[#c46326] underline decoration-[#c46326] underline-offset-4 transition-colors hover:text-brand-orange"
          >
            {rangeLabel}
          </button>
        </p>
      </div>

      {/* Search */}
      <div className="px-5 pb-5 md:px-7 md:pb-9">
        <div
          className={
            searchVariant === "boxed"
              ? "flex items-center gap-2.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 transition-colors focus-within:border-[#d97736]"
              : "flex items-center gap-3.5 border-b border-[#6b7280] pt-1 pb-3 pl-2 transition-colors focus-within:border-[#d97736]"
          }
        >
          <Search
            className="h-[18px] w-[18px] shrink-0 text-[#4b5563]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label="Search transactions"
            className="flex-1 bg-transparent text-[15px] font-normal text-[#1c1c1e] placeholder:font-normal placeholder:text-[#4b5563] focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full p-0.5 text-[#4b5563] transition-colors hover:text-[#1c1c1e]"
            >
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Transaction list */}
      {activeTab === "history" ? (
        filtered.length > 0 ? (
          <ul
            aria-label="Transaction history"
            className="divide-y divide-border-default px-3 pb-4"
          >
            {filtered.map((t) => (
              <TransactionRow key={t.id} transaction={t} />
            ))}
          </ul>
        ) : query.trim().length > 0 ? (
          <p className="px-5 pb-6 text-sm font-normal text-text-secondary md:px-7">
            {copy.noSearchMatches}
          </p>
        ) : null
      ) : (
        <p className="px-5 pb-6 text-sm font-normal text-text-secondary md:px-7">
          {copy.noUpcoming}
        </p>
      )}
    </div>
  );
}
