"use client";

import { useId, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { Camera, CheckCircle2 } from "lucide-react";
import { formatUsd, parseUsdInputToCents } from "@/lib/money";
import { DashboardScenicShell } from "./DashboardScenicShell";
import { useDashboardData } from "./DashboardDataContext";

interface DepositReceipt {
  referenceId: string;
  amountCents: number;
  accountName: string;
}

/**
 * Mobile Check Deposit page view.
 * Allows selecting a target account, entering a USD amount, attaching
 * local-only front/back check photos, and recording a pending demo deposit.
 */
export function MobileDepositView() {
  const { accounts, submitMobileDeposit } = useDashboardData();

  const [accountId, setAccountId] = useState(accounts[0]?.id ?? "");
  const [amountInput, setAmountInput] = useState("");
  const [frontFileName, setFrontFileName] = useState<string | null>(null);
  const [backFileName, setBackFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<DepositReceipt | null>(null);

  const accountSelectId = useId();
  const amountInputId = useId();
  const frontInputId = useId();
  const backInputId = useId();

  function handleFileChange(
    event: ChangeEvent<HTMLInputElement>,
    side: "front" | "back"
  ) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file for the check photo.");
      return;
    }
    setError(null);
    if (side === "front") {
      setFrontFileName(file.name);
    } else {
      setBackFileName(file.name);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const parsed = parseUsdInputToCents(amountInput);
    if (!parsed.ok) {
      setError(parsed.error);
      return;
    }

    if (parsed.cents <= 0) {
      setError("Enter a check amount greater than $0.00.");
      return;
    }

    if (!frontFileName || !backFileName) {
      setError("Please add photos of both the front and back of the check.");
      return;
    }

    const targetAccount = accounts.find((a) => a.id === accountId);
    const result = submitMobileDeposit({
      accountId,
      amountCents: parsed.cents,
    });

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setReceipt({
      referenceId: result.referenceId,
      amountCents: parsed.cents,
      accountName: targetAccount?.name ?? "Account",
    });
    setAmountInput("");
    setFrontFileName(null);
    setBackFileName(null);
  }

  return (
    <DashboardScenicShell
      mobileTitle="Deposit a check"
      activeMobileTab="deposit"
    >
      {/* Full-width orange header band + curved white page surface */}
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <h2 className="text-2xl font-bold text-[#1c1c1e]">
              Mobile Check Deposit
            </h2>
            <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
              Daily mobile deposit limit: $5,000.00. Endorse the back before
              capturing.
            </p>
          </div>
        </section>

        {/* Curved-top full-width white body */}
        <div className="flex-1 rounded-t-2xl bg-white">
          <div className="mx-auto w-full max-w-[1080px] pb-10 sm:px-4 lg:px-6">
        <div className="max-w-[820px]">
          {receipt ? (
            <div className="px-5 py-8 sm:px-4 lg:px-4">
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
                    <h4 className="text-lg font-bold text-[#1c1c1e]">
                      Deposit submitted (pending)
                    </h4>
                    <p className="mt-1 text-sm font-normal text-[#374151]">
                      Reference{" "}
                      <span className="font-semibold">
                        {receipt.referenceId}
                      </span>{" "}
                      —{" "}
                      <span className="font-semibold tabular-nums">
                        {formatUsd(receipt.amountCents)}
                      </span>{" "}
                      added as pending to {receipt.accountName}. Available
                      balance updates after clearing.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
                  >
                    Deposit another check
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
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 px-5 py-7 sm:px-4 lg:px-4"
            >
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
                    htmlFor={accountSelectId}
                    className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                  >
                    Deposit to
                  </label>
                  <select
                    id={accountSelectId}
                    value={accountId}
                    onChange={(e) => setAccountId(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal text-[#1c1c1e] focus:border-[#d97736] focus:outline-none"
                  >
                    {accounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.name} ({account.accountNumberMasked}) —{" "}
                        {formatUsd(account.balanceCents)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={amountInputId}
                    className="mb-1.5 block text-sm font-semibold text-[#1c1c1e]"
                  >
                    Check amount (USD)
                  </label>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-semibold text-[#4b5563]"
                    >
                      $
                    </span>
                    <input
                      id={amountInputId}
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
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label
                  htmlFor={frontInputId}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors ${
                    frontFileName
                      ? "border-emerald-400 bg-emerald-50/50"
                      : "border-slate-300 bg-slate-50 hover:border-[#f47b34] hover:bg-brand-orange-soft/40"
                  }`}
                >
                  <input
                    id={frontInputId}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "front")}
                    className="sr-only"
                  />
                  {frontFileName ? (
                    <CheckCircle2
                      className="h-7 w-7 text-emerald-700"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  ) : (
                    <Camera
                      className="h-7 w-7 text-[#c46326]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                  <span className="mt-2.5 text-sm font-semibold text-[#1c1c1e]">
                    Front of check
                  </span>
                  <span className="mt-1 max-w-full truncate text-xs font-normal text-[#4b5563]">
                    {frontFileName ?? "Tap to capture or choose image"}
                  </span>
                </label>

                <label
                  htmlFor={backInputId}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors ${
                    backFileName
                      ? "border-emerald-400 bg-emerald-50/50"
                      : "border-slate-300 bg-slate-50 hover:border-[#f47b34] hover:bg-brand-orange-soft/40"
                  }`}
                >
                  <input
                    id={backInputId}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "back")}
                    className="sr-only"
                  />
                  {backFileName ? (
                    <CheckCircle2
                      className="h-7 w-7 text-emerald-700"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  ) : (
                    <Camera
                      className="h-7 w-7 text-[#c46326]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                  <span className="mt-2.5 text-sm font-semibold text-[#1c1c1e]">
                    Back of check
                  </span>
                  <span className="mt-1 max-w-full truncate text-xs font-normal text-[#4b5563]">
                    {backFileName ?? "Tap to capture or choose image"}
                  </span>
                </label>
              </div>

              <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-normal text-[#4b5563]">
                Endorse the back with your signature and write{" "}
                <span className="font-semibold text-[#1c1c1e]">
                  &ldquo;For mobile deposit only at Solarity CU.&rdquo;
                </span>
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                <p className="text-xs font-normal text-[#4b5563]">
                  Funds are typically available within 1&ndash;2 business days.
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
                    <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Submit deposit
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
      </div>
      </div>
    </DashboardScenicShell>
  );
}
