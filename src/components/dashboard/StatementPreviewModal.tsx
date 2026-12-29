"use client";

import { useEffect } from "react";
import { Printer, X } from "lucide-react";
import { formatUsd } from "@/lib/money";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useDashboardData } from "./DashboardDataContext";

export interface StatementPreviewModalProps {
  title: string;
  date: string;
  onClose: () => void;
}

/**
 * Formatted Solarity Credit Union statement preview modal with print support.
 */
export function StatementPreviewModal({
  title,
  date,
  onClose,
}: StatementPreviewModalProps) {
  const { member, accounts } = useDashboardData();
  const totalCents = accounts.reduce((sum, a) => sum + a.balanceCents, 0);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="statement-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h3
            id="statement-preview-title"
            className="text-base font-bold text-[#1c1c1e]"
          >
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close statement preview"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#4b5563] transition-colors hover:bg-slate-100 hover:text-[#1c1c1e]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <BrandLogo size="sm" variant="default" />
            <div className="text-left text-xs font-normal text-[#4b5563] sm:text-right">
              <p className="font-semibold text-[#1c1c1e]">{member.fullName}</p>
              <p>{member.email}</p>
              <p className="mt-1">Statement date: {date}</p>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold tracking-wider text-[#4b5563] uppercase">
              Account Summary
            </h4>
            <dl className="divide-y divide-slate-200 rounded-xl border border-slate-200">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
                >
                  <div>
                    <dt className="font-bold text-[#1c1c1e]">{account.name}</dt>
                    <dd className="text-xs font-normal text-[#6b7280]">
                      {account.accountNumberMasked}
                    </dd>
                  </div>
                  <dd className="font-bold text-[#1c1c1e] tabular-nums">
                    {formatUsd(account.balanceCents)}
                  </dd>
                </div>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 px-4 py-3 text-sm">
                <dt className="font-bold text-[#1c1c1e]">
                  Combined ending balance
                </dt>
                <dd className="font-bold text-[#c46326] tabular-nums">
                  {formatUsd(totalCents)}
                </dd>
              </div>
            </dl>
          </div>

          <p className="text-xs font-normal text-[#6b7280]">
            Solarity Credit Union &middot; P.O. Box 4200, Solarity, WA
            98901-4200 &middot; Member Care: 800.463.5262
          </p>

          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#f47b34] px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print statement
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
