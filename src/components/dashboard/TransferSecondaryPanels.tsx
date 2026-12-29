"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import {
  BadgeDollarSign,
  CheckCircle2,
  CircleDollarSign,
  History,
  Landmark,
  Trash2,
} from "lucide-react";
import { formatUsd, parseUsdInputToCents } from "@/lib/money";
import { useDashboardData } from "./DashboardDataContext";

const EXTERNAL_BANKS = [
  "Pacific Coast Bank (••••6104)",
  "Cascade Federal Bank (••••3319)",
] as const;

const BILL_PAYEES = [
  "City Power & Light",
  "Cascade Fiber Internet",
  "Evergreen Auto Insurance",
] as const;

export function ExternalTransferPanel() {
  const { accounts, executeExternalTransfer } = useDashboardData();
  const [accountId, setAccountId] = useState(accounts[0]?.id ?? "");
  const [direction, setDirection] = useState<"to-external" | "from-external">(
    "to-external"
  );
  const [bankLabel, setBankLabel] = useState<string>(EXTERNAL_BANKS[0]);
  const [amountInput, setAmountInput] = useState("");
  const [memo, setMemo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    amountCents: number;
    direction: "to-external" | "from-external";
    bankLabel: string;
  } | null>(null);

  const accountSelectId = useId();
  const bankSelectId = useId();
  const directionSelectId = useId();
  const amountId = useId();
  const memoId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const parsed = parseUsdInputToCents(amountInput);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    const result = executeExternalTransfer({
      accountId,
      direction,
      externalBankLabel: bankLabel,
      amountCents: parsed.cents,
      memo,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setReceipt({
      referenceId: result.referenceId,
      amountCents: parsed.cents,
      direction,
      bankLabel,
    });
    setAmountInput("");
    setMemo("");
  }

  return (
    <div className="px-5 py-7 sm:px-6 md:px-7">
      {receipt ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-lg font-bold text-[#1c1c1e]">
                External transfer submitted
              </h3>
              <p className="mt-1 text-sm font-normal text-[#374151]">
                Confirmation{" "}
                <span className="font-semibold">{receipt.referenceId}</span> —{" "}
                <span className="font-semibold tabular-nums">
                  {formatUsd(receipt.amountCents)}
                </span>{" "}
                {receipt.direction === "to-external" ? "sent to" : "requested from"}{" "}
                {receipt.bankLabel}. Standard ACH delivery is 1&ndash;3 business
                days.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
          >
            New external transfer
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-normal text-red-800"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={directionSelectId}
                className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
              >
                Transfer direction
              </label>
              <select
                id={directionSelectId}
                value={direction}
                onChange={(e) =>
                  setDirection(e.target.value as "to-external" | "from-external")
                }
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
              >
                <option value="to-external">Send to external bank</option>
                <option value="from-external">Pull from external bank</option>
              </select>
            </div>

            <div>
              <label
                htmlFor={bankSelectId}
                className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
              >
                Linked external account
              </label>
              <select
                id={bankSelectId}
                value={bankLabel}
                onChange={(e) => setBankLabel(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
              >
                {EXTERNAL_BANKS.map((bank) => (
                  <option key={bank} value={bank}>
                    {bank}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={accountSelectId}
                className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
              >
                Solarity account
              </label>
              <select
                id={accountSelectId}
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
              >
                {accounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.accountNumberMasked}) —{" "}
                    {formatUsd(a.availableBalanceCents)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={amountId}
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
                  id={amountId}
                  type="text"
                  inputMode="decimal"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="0.00"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 text-sm font-normal text-[#1c1c1e] tabular-nums"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor={memoId}
              className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
            >
              Memo (optional)
            </label>
            <input
              id={memoId}
              type="text"
              maxLength={80}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="Reference note"
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
            />
          </div>

          <div className="flex justify-end border-t border-slate-200 pt-5">
            <button
              type="submit"
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
            >
              <Landmark className="h-4 w-4" aria-hidden="true" />
              Submit ACH transfer
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export function ScheduledTransfersPanel() {
  const { scheduledTransfers, cancelScheduledTransfer } = useDashboardData();

  return (
    <div className="px-5 py-7 sm:px-6 md:px-7">
      {scheduledTransfers.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-10 text-center">
          <History
            className="mx-auto h-7 w-7 text-[#c46326]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold text-[#1c1c1e]">
            No scheduled transfers
          </p>
          <p className="mt-1 text-xs font-normal text-[#4b5563]">
            Select Weekly, Bi-weekly, or Monthly on Make a Transfer to add a
            recurring transfer here.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {scheduledTransfers.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <p className="text-sm font-bold text-[#1c1c1e]">
                  {item.fromAccountName} &rarr; {item.toAccountName}
                </p>
                <p className="mt-0.5 text-xs font-normal text-[#4b5563]">
                  {item.frequency} &middot; Next transfer: {item.nextDate}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-[#1c1c1e] tabular-nums">
                  {formatUsd(item.amountCents)}
                </span>
                <button
                  type="button"
                  onClick={() => cancelScheduledTransfer(item.id)}
                  aria-label={`Cancel scheduled transfer from ${item.fromAccountName} to ${item.toAccountName}`}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#374151] transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Cancel
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function BillPayPanel() {
  const { accounts, executeBillPayment } = useDashboardData();
  const [fromAccountId, setFromAccountId] = useState(
    accounts.find((a) => a.type === "checking")?.id ?? accounts[0]?.id ?? ""
  );
  const [payeeName, setPayeeName] = useState<string>(BILL_PAYEES[0]);
  const [amountInput, setAmountInput] = useState("");
  const [deliverDate, setDeliverDate] = useState("2026-12-30");
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    amountCents: number;
    payeeName: string;
    deliverDate: string;
  } | null>(null);

  const payeeId = useId();
  const accountId = useId();
  const amountId = useId();
  const dateId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const parsed = parseUsdInputToCents(amountInput);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    const result = executeBillPayment({
      fromAccountId,
      payeeName,
      amountCents: parsed.cents,
      deliverDate,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setReceipt({
      referenceId: result.referenceId,
      amountCents: parsed.cents,
      payeeName,
      deliverDate,
    });
    setAmountInput("");
  }

  return (
    <div className="px-5 py-7 sm:px-6 md:px-7">
      {receipt ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-lg font-bold text-[#1c1c1e]">
                Bill payment scheduled
              </h3>
              <p className="mt-1 text-sm font-normal text-[#374151]">
                Confirmation{" "}
                <span className="font-semibold">{receipt.referenceId}</span> —{" "}
                <span className="font-semibold tabular-nums">
                  {formatUsd(receipt.amountCents)}
                </span>{" "}
                to {receipt.payeeName} (estimated delivery{" "}
                {receipt.deliverDate}).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
          >
            Pay another bill
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-normal text-red-800"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={payeeId}
                className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
              >
                Payee
              </label>
              <select
                id={payeeId}
                value={payeeName}
                onChange={(e) => setPayeeName(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
              >
                {BILL_PAYEES.map((payee) => (
                  <option key={payee} value={payee}>
                    {payee}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor={accountId}
                className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
              >
                Pay from
              </label>
              <select
                id={accountId}
                value={fromAccountId}
                onChange={(e) => setFromAccountId(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
              >
                {accounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.accountNumberMasked}) —{" "}
                    {formatUsd(a.availableBalanceCents)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={amountId}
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
                  id={amountId}
                  type="text"
                  inputMode="decimal"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="0.00"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 text-sm font-normal text-[#1c1c1e] tabular-nums"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor={dateId}
                className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
              >
                Deliver by
              </label>
              <input
                id={dateId}
                type="date"
                value={deliverDate}
                onChange={(e) => setDeliverDate(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
              />
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-200 pt-5">
            <button
              type="submit"
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
            >
              <CircleDollarSign className="h-4 w-4" aria-hidden="true" />
              Schedule payment
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export function PayLoanPanel() {
  const { accounts, loanBalanceCents, executeLoanPayment } = useDashboardData();
  const [fromAccountId, setFromAccountId] = useState(accounts[0]?.id ?? "");
  const [amountInput, setAmountInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    amountCents: number;
  } | null>(null);

  const accountId = useId();
  const amountId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const parsed = parseUsdInputToCents(amountInput);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }
    const result = executeLoanPayment({
      fromAccountId,
      amountCents: parsed.cents,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setReceipt({ referenceId: result.referenceId, amountCents: parsed.cents });
    setAmountInput("");
  }

  return (
    <div className="space-y-5 px-5 py-7 sm:px-6 md:px-7">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#4b5563] uppercase">
            Auto Loan &middot; ••••2048
          </p>
          <p className="mt-1 text-2xl font-bold text-[#1c1c1e] tabular-nums">
            {formatUsd(loanBalanceCents)}
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-xs font-normal text-[#4b5563]">APR</p>
          <p className="text-sm font-bold text-[#1c1c1e] tabular-nums">5.23%</p>
        </div>
      </div>

      {receipt ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-lg font-bold text-[#1c1c1e]">
                Loan payment posted
              </h3>
              <p className="mt-1 text-sm font-normal text-[#374151]">
                Confirmation{" "}
                <span className="font-semibold">{receipt.referenceId}</span> —{" "}
                <span className="font-semibold tabular-nums">
                  {formatUsd(receipt.amountCents)}
                </span>{" "}
                applied toward Auto Loan ••••2048. Remaining balance:{" "}
                <span className="font-semibold tabular-nums">
                  {formatUsd(loanBalanceCents)}
                </span>
                .
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
          >
            Make another payment
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-normal text-red-800"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={accountId}
                className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
              >
                Pay from
              </label>
              <select
                id={accountId}
                value={fromAccountId}
                onChange={(e) => setFromAccountId(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e]"
              >
                {accounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.accountNumberMasked}) —{" "}
                    {formatUsd(a.availableBalanceCents)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor={amountId}
                className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
              >
                Payment amount (USD)
              </label>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-semibold text-[#4b5563]"
                >
                  $
                </span>
                <input
                  id={amountId}
                  type="text"
                  inputMode="decimal"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="0.00"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 text-sm font-normal text-[#1c1c1e] tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end border-t border-slate-200 pt-5">
            <button
              type="submit"
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#f47b34] px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
            >
              <BadgeDollarSign className="h-4 w-4" aria-hidden="true" />
              Submit loan payment
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
