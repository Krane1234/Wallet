"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import { useRouter, useSearchParams } from "next/navigation";
import { AccountsSidebar } from "./AccountsSidebar";
import { AccountSummaryPanel } from "./AccountSummaryPanel";
import { DashboardMobileTopBar } from "./DashboardMobileTopBar";
import { DashboardMobileBottomNav } from "./DashboardMobileBottomNav";
import type { MobileBottomNavTabId } from "./DashboardMobileBottomNav";
import { MobileAccountsList } from "./MobileAccountsList";
import { MobileAccountSummary } from "./MobileAccountSummary";
import { MobileTransferView } from "./MobileTransferView";
import { MobileMenuView } from "./MobileMenuView";
import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

/**
 * Main authenticated dashboard layout.
 * Full-bleed scenic background with a pinned sidebar and a floating
 * Account Summary panel on desktop, plus dedicated mobile views.
 */
export function DashboardShell() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMobileTab: MobileBottomNavTabId =
    searchParams.get("tab") === "menu" ? "menu" : "accounts";
  const { accounts, transactions, activeAccountId, setActiveAccountId, locale } =
    useDashboardData();
  const copy = DASHBOARD_COPY[locale];
  const [mobileView, setMobileView] = useState<"list" | "detail">("list");
  const [mobileTab, setMobileTab] =
    useState<MobileBottomNavTabId>(initialMobileTab);

  const activeAccount =
    accounts.find((a) => a.id === activeAccountId) ?? accounts[0];

  if (!activeAccount) return null;

  function handleMobileSelectAccount(id: string) {
    setActiveAccountId(id);
    setMobileView("detail");
  }

  function handleMobileSelectTab(tab: MobileBottomNavTabId) {
    if (tab === "deposit") {
      router.push("/dashboard/deposit");
      return;
    }
    if (tab === "chat") {
      router.push("/dashboard/messages?tab=chat");
      return;
    }
    setMobileTab(tab);
    if (tab === "accounts" || tab === "transfer") {
      setMobileView("list");
    }
  }

  const isMobileDetail = mobileTab === "accounts" && mobileView === "detail";
  const isMobileTransfer = mobileTab === "transfer";
  const isMobileMenu = mobileTab === "menu";
  const hasDedicatedMobileHeader = isMobileDetail || isMobileMenu;

  return (
    <div className="flex flex-1 w-full flex-col overflow-hidden">
      {/* Mobile/tablet top bar */}
      <div
        className={
          hasDedicatedMobileHeader ? "hidden md:block lg:hidden" : "lg:hidden"
        }
      >
        <DashboardMobileTopBar
          title={
            isMobileTransfer ? copy.makeTransferTitle : copy.accountsTitle
          }
          showActions={!isMobileTransfer}
        />
      </div>

      {/* Mobile full-width Account Summary view */}
      {isMobileDetail && (
        <div className="flex-1 overflow-hidden md:hidden">
          <MobileAccountSummary
            account={activeAccount}
            transactions={transactions}
            onBack={() => setMobileView("list")}
          />
        </div>
      )}

      {/* Mobile full-screen Menu view */}
      {isMobileMenu && (
        <div className="flex-1 overflow-hidden md:hidden">
          <MobileMenuView
            onClose={() => {
              setMobileTab("accounts");
              setMobileView("list");
            }}
            onSelectAccounts={() => {
              setMobileTab("accounts");
              setMobileView("list");
            }}
            onSelectTransfer={() => {
              setMobileTab("transfer");
              setMobileView("list");
            }}
          />
        </div>
      )}

      {/* Lake-background shell (mobile list/transfer views + all tablet/desktop views) */}
      <div
        className={`relative flex-1 w-full overflow-hidden ${
          hasDedicatedMobileHeader ? "hidden md:block" : "block"
        }`}
      >
        {/* Background photo */}
        <div className="absolute inset-0 z-0">
          <Image
            src={assetPath("/images/dashboard-bg.jpg")}
            alt=""
            fill
            className="object-cover object-center"
            priority
            aria-hidden="true"
          />
          {/* Dark overlay so text is readable */}
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
        </div>

        {/* Fixed left sidebar + scrollable main content area */}
        <div className="relative z-10 flex h-full flex-col overflow-hidden md:flex-row">
          {/* Left sidebar (pinned, does not scroll with main content) */}
          <div className="hidden h-full shrink-0 flex-col md:flex md:w-[230px] lg:w-[250px]">
            <AccountsSidebar
              accounts={accounts}
              activeAccountId={activeAccountId}
              onSelectAccount={setActiveAccountId}
            />
          </div>

          {/* Main content area (sole vertical scroll container) */}
          <main
            aria-label="Account summary"
            className="flex-1 overflow-y-auto px-0 py-0 md:px-5 md:py-6 md:pl-0 md:pr-10 lg:py-8"
          >
            {/* Mobile: Make a transfer view or stacked Accounts list */}
            <div className="md:hidden">
              {isMobileTransfer ? (
                <MobileTransferView />
              ) : (
                <MobileAccountsList
                  accounts={accounts}
                  onSelectAccount={handleMobileSelectAccount}
                />
              )}
            </div>

            {/* Desktop: Account Summary panel */}
            <div className="hidden md:block">
              <AccountSummaryPanel
                account={activeAccount}
                transactions={transactions}
              />
            </div>
          </main>
        </div>

        {/* Floating "Let's Chat" button (desktop only; mobile uses bottom nav Chat tab) */}
        <Link
          href="/dashboard/messages?tab=chat"
          aria-label="Open live chat"
          className="fixed bottom-6 right-6 z-20 hidden items-center gap-2 rounded-full bg-brand-orange px-4 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-brand-orange-hover lg:inline-flex"
        >
          <span>{copy.letsChat}</span>
          {/* Chat bubble icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </Link>
      </div>

      {/* Mobile/tablet bottom navigation bar */}
      <DashboardMobileBottomNav
        activeId={mobileTab}
        onSelectTab={handleMobileSelectTab}
      />
    </div>
  );
}
