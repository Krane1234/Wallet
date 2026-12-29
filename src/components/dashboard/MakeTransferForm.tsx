"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowLeftRight, CheckCircle2 } from "lucide-react";
import { formatUsd, parseUsdInputToCents } from "@/lib/money";
import { useDashboardData } from "./DashboardDataContext";

export interface MakeTransferFormProps {
  defaultFromId?: string;
  defaultToId?: string;
}

interface TransferReceipt {
  referenceId: string;
  amountCents: number;
  fromName: string;
  toName: string;
  frequency: string;
  date: string;
  memo?: string;
}

/**
 * Internal account-to-account transfer form using integer-cent validation.
 * Executes live updates against DashboardDataContext demo accounts & history.
 */
export function MakeTransferForm({
  defaultFromId,
  defaultToId,
}: MakeTransferFormProps) {
  const { accounts, executeInternalTransfer } = useDashboardData();

  const initialFrom =
    accounts.find((a) => a.id === defaultFromId)?.id ?? accounts[0]?.id ?? "";
  const initialTo =
    accounts.find((a) => a.id === defaultToId && a.id !== initialFrom)?.id ??
    accounts.find((a) => a.id !== initialFrom)?.id ??
    "";

  const [fromAccountId, setFromAccountId] = useState(initialFrom);
  const [toAccountId, setToAccountId] = useState(initialTo);
  const [amountInput, setAmountInput] = useState("");
  const [frequency, setFrequency] = useState("One time");
  const [transferDate, setTransferDate] = useState("2026-12-28");
  const [memo, setMemo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<TransferReceipt | null>(null);

  const fromSelectId = useId();
  const toSelectId = useId();
  const amountFieldId = useId();
  const frequencyFieldId = useId();
  const dateFieldId = useId();
  const memoFieldId = useId();

  const selectedFromAccount = accounts.find((a) => a.id === fromAccountId);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const parsed = parseUsdInputToCents(amountInput);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }

    if (parsed.cents <= 0) {
      setError("Enter a transfer amount greater than $0.00.");
      return;
    }

    const fromAccount = accounts.find((a) => a.id === fromAccountId);
    const toAccount = accounts.find((a) => a.id === toAccountId);

    const result = executeInternalTransfer({
      fromAccountId,
      toAccountId,
      amountCents: parsed.cents,
      memo,
      frequency,
      transferDate,
    });

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setReceipt({
      referenceId: result.referenceId,
      amountCents: parsed.cents,
      fromName: fromAccount?.name ?? "Source account",
      toName: toAccount?.name ?? "Destination account",
      frequency,
      date: transferDate,
      memo: memo.trim() || undefined,
    });
    setAmountInput("");
    setMemo("");
  }

  if (receipt) {
    const updatedFrom = accounts.find((a) => a.id === fromAccountId);
    const updatedTo = accounts.find((a) => a.id === toAccountId);

    return (
      <div className="px-6 py-8 md:px-7">
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div>
              <h3 className="text-lg font-bold text-[#1c1c1e]">
                Transfer complete
              </h3>
              <p className="mt-1 text-sm font-normal text-[#374151]">
                Confirmation <span className="font-semibold">{receipt.referenceId}</span> —{" "}
                <span className="font-semibold tabular-nums">
                  {formatUsd(receipt.amountCents)}
                </span>{" "}
                moved from {receipt.fromName} to {receipt.toName}.
              </p>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-emerald-200/80 pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-normal text-[#4b5563]">Frequency</dt>
              <dd className="font-semibold text-[#1c1c1e]">
                {receipt.frequency} ({receipt.date})
              </dd>
            </div>
            {receipt.memo && (
              <div>
                <dt className="font-normal text-[#4b5563]">Memo</dt>
                <dd className="font-semibold text-[#1c1c1e]">{receipt.memo}</dd>
              </div>
            )}
            {updatedFrom && (
              <div>
                <dt className="font-normal text-[#4b5563]">
                  New {updatedFrom.name} available
                </dt>
                <dd className="font-semibold text-[#1c1c1e] tabular-nums">
                  {formatUsd(updatedFrom.availableBalanceCents)}
                </dd>
              </div>
            )}
            {updatedTo && (
              <div>
                <dt className="font-normal text-[#4b5563]">
                  New {updatedTo.name} available
                </dt>
                <dd className="font-semibold text-[#1c1c1e] tabular-nums">
                  {formatUsd(updatedTo.availableBalanceCents)}
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
            >
              Make another transfer
            </button>
            <Link
              href="/dashboard"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
            >
              Back to Accounts
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 px-6 py-7 md:px-7">
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-normal text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fromSelectId}
            className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
          >
            From account
          </label>
          <select
            id={fromSelectId}
            value={fromAccountId}
            onChange={(e) => {
              setFromAccountId(e.target.value);
              setError(null);
            }}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e] focus:border-[#d97736] focus:outline-none"
          >
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name} ({account.accountNumberMasked}) —{" "}
                {formatUsd(account.availableBalanceCents)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={toSelectId}
            className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
          >
            To account
          </label>
          <select
            id={toSelectId}
            value={toAccountId}
            onChange={(e) => {
              setToAccountId(e.target.value);
              setError(null);
            }}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e] focus:border-[#d97736] focus:outline-none"
          >
            {accounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name} ({account.accountNumberMasked}) —{" "}
                {formatUsd(account.availableBalanceCents)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={amountFieldId}
          className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
        >
          Amount (USD)
        </label>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-semibold text-[#4b5563]"
          >
            $
          </span>
          <input
            id={amountFieldId}
            type="text"
            inputMode="decimal"
            value={amountInput}
            onChange={(e) => {
              setAmountInput(e.target.value);
              if (error) setError(null);
            }}
            placeholder="0.00"
            className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 text-sm font-normal text-[#1c1c1e] tabular-nums placeholder:text-slate-400 focus:border-[#d97736] focus:outline-none"
          />
        </div>
        {selectedFromAccount && (
          <p className="mt-1.5 text-xs font-normal text-[#4b5563]">
            Available in {selectedFromAccount.name}:{" "}
            <span className="font-semibold text-[#1c1c1e] tabular-nums">
              {formatUsd(selectedFromAccount.availableBalanceCents)}
            </span>
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={frequencyFieldId}
            className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
          >
            Frequency
          </label>
          <select
            id={frequencyFieldId}
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e] focus:border-[#d97736] focus:outline-none"
          >
            <option value="One time">One time</option>
            <option value="Weekly">Weekly</option>
            <option value="Bi-weekly">Bi-weekly</option>
            <option value="Monthly">Monthly</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={dateFieldId}
            className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
          >
            Transfer date
          </label>
          <input
            id={dateFieldId}
            type="date"
            value={transferDate}
            onChange={(e) => setTransferDate(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e] focus:border-[#d97736] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={memoFieldId}
          className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
        >
          Memo (optional)
        </label>
        <input
          id={memoFieldId}
          type="text"
          maxLength={80}
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="Add a short note for your records"
          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e] placeholder:text-slate-400 focus:border-[#d97736] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <p className="text-xs font-normal text-[#4b5563]">
          Internal transfers post immediately.
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-orange-hover"
          >
            <ArrowLeftRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            Submit transfer
          </button>
        </div>
      </div>
    </form>
  );
}
