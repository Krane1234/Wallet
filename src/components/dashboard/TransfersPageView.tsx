"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { DashboardScenicShell } from "./DashboardScenicShell";
import { MakeTransferForm } from "./MakeTransferForm";
import {
  BillPayPanel,
  ExternalTransferPanel,
  PayLoanPanel,
  ScheduledTransfersPanel,
} from "./TransferSecondaryPanels";

type TransferTabId = "make" | "external" | "scheduled" | "bill-pay" | "pay-loan";

interface TransferTab {
  id: TransferTabId;
  label: string;
}

const TABS: readonly TransferTab[] = [
  { id: "make", label: "Make a Transfer" },
  { id: "external", label: "External Transfers" },
  { id: "scheduled", label: "Scheduled Transfers" },
  { id: "bill-pay", label: "Bill Pay" },
  { id: "pay-loan", label: "Pay Loan" },
];

function resolveTab(raw: string | null): TransferTabId {
  if (
    raw === "external" ||
    raw === "scheduled" ||
    raw === "bill-pay" ||
    raw === "pay-loan"
  ) {
    return raw;
  }
  return "make";
}

/**
 * Transfers & Payments page view with full-page white layout and curved header seam.
 */
export function TransfersPageView() {
  const searchParams = useSearchParams();
  const initialTab = resolveTab(searchParams.get("tab"));
  const fromParam = searchParams.get("from") ?? undefined;
  const toParam = searchParams.get("to") ?? undefined;

  const [activeTab, setActiveTab] = useState<TransferTabId>(initialTab);

  return (
    <DashboardScenicShell
      mobileTitle="Make a transfer"
      activeMobileTab="transfer"
    >
      {/* Full-width orange header band + curved white page surface */}
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <h2 className="text-2xl font-bold text-[#1c1c1e]">
              Transfers &amp; Payments
            </h2>
            <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
              Transfer between your Solarity CU accounts or manage scheduled
              payments.
            </p>
          </div>
        </section>

        {/* Curved-top full-width white body */}
        <div className="flex-1 rounded-t-2xl bg-white">
          {/* Tab strip */}
          <div className="w-full border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Transfers and payments sections"
          className="mx-auto flex w-full max-w-[1080px] flex-wrap gap-x-1 px-4 sm:px-8 lg:px-10"
        >
          {TABS.map((tab) => {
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

      {/* Full-page content body */}
      <div className="mx-auto w-full max-w-[1080px] bg-white pb-10 sm:px-4 lg:px-6">
        <div className="max-w-[820px]">
          {activeTab === "make" && (
            <MakeTransferForm
              defaultFromId={fromParam}
              defaultToId={toParam}
            />
          )}

          {activeTab === "external" && <ExternalTransferPanel />}

          {activeTab === "scheduled" && <ScheduledTransfersPanel />}

          {activeTab === "bill-pay" && <BillPayPanel />}

          {activeTab === "pay-loan" && <PayLoanPanel />}
        </div>
      </div>
      </div>
      </div>
    </DashboardScenicShell>
  );
}
