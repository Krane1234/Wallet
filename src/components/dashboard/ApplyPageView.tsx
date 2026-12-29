"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Landmark,
  PiggyBank,
} from "lucide-react";
import { DashboardScenicShell } from "./DashboardScenicShell";

type ApplyTabId = "deposit" | "loans" | "cards" | "status";

interface OfferProduct {
  id: string;
  title: string;
  rateLabel: string;
  summary: string;
  icon: ReactNode;
}

interface DemoApplication {
  referenceId: string;
  productTitle: string;
  submittedAt: string;
  status: "Pending review";
}

const DEPOSIT_PRODUCTS: readonly OfferProduct[] = [
  {
    id: "solarity-savers",
    title: "Solarity Savers",
    rateLabel: "Rates up to 5.00% APY",
    summary: "Earn higher dividends on dedicated savings goals in USD.",
    icon: <PiggyBank className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "bonus-savings",
    title: "Bonus Savings",
    rateLabel: "Rates up to 3.05% APY",
    summary: "Flexible everyday savings with no monthly maintenance fee.",
    icon: <PiggyBank className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />,
  },
];

const LOAN_PRODUCTS: readonly OfferProduct[] = [
  {
    id: "auto-loans",
    title: "Auto Loans",
    rateLabel: "Rates as low as 5.23% APR",
    summary: "Finance a new or used vehicle with straightforward terms.",
    icon: <Landmark className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "home-equity",
    title: "Home Equity Line",
    rateLabel: "Rates as low as 7.25% APR",
    summary: "Tap into your home's equity for renovations or major expenses.",
    icon: <Landmark className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />,
  },
];

const CARD_PRODUCTS: readonly OfferProduct[] = [
  {
    id: "everyday-rewards",
    title: "Solarity Everyday Rewards Card",
    rateLabel: "No annual fee",
    summary: "Earn cash-back rewards on groceries, dining, and bills.",
    icon: <CreditCard className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />,
  },
  {
    id: "low-rate-card",
    title: "Solarity Low-Rate Card",
    rateLabel: "Low variable APR",
    summary: "Simple low-rate card built for everyday purchasing flexibility.",
    icon: <CreditCard className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />,
  },
];

function resolveTab(raw: string | null): ApplyTabId {
  if (raw === "loans" || raw === "cards" || raw === "status") return raw;
  return "deposit";
}

/**
 * Open & Apply page view showcasing Solarity CU products and demo
 * application status tracking. Tabs wrap cleanly on mobile.
 */
export function ApplyPageView() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<ApplyTabId>(
    resolveTab(searchParams.get("tab"))
  );
  const [applications, setApplications] = useState<readonly DemoApplication[]>(
    []
  );

  function handleStartApplication(productTitle: string) {
    const referenceId = `APP-${String(Date.now()).slice(-6)}`;
    const entry: DemoApplication = {
      referenceId,
      productTitle,
      submittedAt: "Dec 28, 2026",
      status: "Pending review",
    };
    setApplications((prev) => [entry, ...prev]);
    setActiveTab("status");
  }

  function renderProductGrid(products: readonly OfferProduct[]) {
    return (
      <div className="grid grid-cols-1 gap-5 py-7 sm:grid-cols-2">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-orange-soft text-[#c46326]">
                {product.icon}
              </span>
              <h4 className="mt-3 text-base font-bold text-[#1c1c1e]">
                {product.title}
              </h4>
              <p className="mt-1 text-sm font-semibold text-[#c46326]">
                {product.rateLabel}
              </p>
              <p className="mt-2 text-xs font-normal text-[#4b5563]">
                {product.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleStartApplication(product.title)}
              className="mt-5 inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-lg bg-[#f47b34] px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
            >
              Apply now
            </button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <DashboardScenicShell mobileTitle="Open & Apply" activeMobileTab="menu">
      {/* Full-width orange header band + curved white page surface */}
      <div className="flex min-h-full flex-col bg-[#f47b34]">
        <section className="w-full text-[#1c1c1e]">
          <div className="mx-auto w-full max-w-[1080px] px-5 py-7 sm:px-8 lg:px-10">
            <h2 className="text-2xl font-bold text-[#1c1c1e]">
              Open &amp; Apply
            </h2>
            <p className="mt-1.5 text-sm font-normal text-[#1c1c1e]/85">
              Explore competitive Solarity CU savings, lending, and credit card
              options designed for our members.
            </p>
          </div>
        </section>

        {/* Curved-top full-width white body */}
        <div className="flex-1 rounded-t-2xl bg-white">
          {/* Tab strip */}
          <div className="w-full border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Open and apply sections"
          className="mx-auto flex w-full max-w-[1080px] flex-wrap gap-x-1 px-4 sm:px-8 lg:px-10"
        >
          {(
            [
              { id: "deposit", label: "Deposit Accounts" },
              { id: "loans", label: "Loans" },
              { id: "cards", label: "Credit Cards" },
              { id: "status", label: "Application Status" },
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

      {/* Full-page content body */}
      <div className="mx-auto w-full max-w-[1080px] bg-white px-5 pb-10 sm:px-8 lg:px-10">
        {activeTab === "deposit" && renderProductGrid(DEPOSIT_PRODUCTS)}
        {activeTab === "loans" && renderProductGrid(LOAN_PRODUCTS)}
        {activeTab === "cards" && renderProductGrid(CARD_PRODUCTS)}

        {activeTab === "status" && (
          <div className="max-w-[820px] py-7">
            {applications.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-8 text-center">
                <ClipboardCheck
                  className="mx-auto h-7 w-7 text-[#c46326]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm font-semibold text-[#1c1c1e]">
                  No applications yet
                </p>
                <p className="mt-1 text-xs font-normal text-[#4b5563]">
                  Choose a deposit account, loan, or card tab to start a sample
                  application.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-200">
                {applications.map((app) => (
                  <li
                    key={app.referenceId}
                    className="flex flex-wrap items-center justify-between gap-3 py-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#1c1c1e]">
                          {app.productTitle}
                        </p>
                        <p className="text-xs font-normal text-[#6b7280]">
                          {app.referenceId} &middot; Submitted {app.submittedAt}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                      {app.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      </div>
      </div>
    </DashboardScenicShell>
  );
}
