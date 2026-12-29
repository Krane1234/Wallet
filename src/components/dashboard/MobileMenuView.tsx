"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  ArrowUpDown,
  BadgeDollarSign,
  Ban,
  BookOpen,
  ChevronDown,
  CircleDollarSign,
  CircleHelp,
  CircleUserRound,
  CreditCard,
  FileCheck2,
  FileText,
  History,
  Landmark,
  MapPin,
  PhoneCall,
  PiggyBank,
  Plane,
  Rows2,
  Settings,
  Wallet,
  X,
} from "lucide-react";

import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

interface MenuRowItem {
  id: string;
  label: string;
  icon: ReactNode;
  action?: "accounts" | "transfer";
  href?: string;
}

const ACCOUNTS_ITEMS: readonly MenuRowItem[] = [
  {
    id: "accounts-overview",
    label: "Accounts Overview",
    icon: <Wallet className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    action: "accounts",
  },
  {
    id: "year-end-info",
    label: "Year End Information",
    icon: <FileCheck2 className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/statements?tab=year-end",
  },
  {
    id: "view-estatements",
    label: "View eStatements",
    icon: <FileText className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/statements?tab=view",
  },
  {
    id: "manage-estatements",
    label: "Manage eStatements",
    icon: <Rows2 className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/statements?tab=manage",
  },
];

const SELF_SERVICE_ITEMS: readonly MenuRowItem[] = [
  {
    id: "card-management",
    label: "Card Management",
    icon: <CreditCard className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/self-service?tab=cards",
  },
  {
    id: "stop-check",
    label: "Stop Check Payment",
    icon: <Ban className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/self-service?tab=stop-check",
  },
  {
    id: "order-checks",
    label: "Order Checks",
    icon: <BookOpen className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/self-service?tab=checks",
  },
  {
    id: "travel-notices",
    label: "Travel Notifications",
    icon: <Plane className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/self-service?tab=travel",
  },
];

const OPEN_APPLY_ITEMS: readonly MenuRowItem[] = [
  {
    id: "open-deposit",
    label: "Open an Account",
    icon: <PiggyBank className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/apply",
  },
  {
    id: "apply-loan",
    label: "Apply for a Loan",
    icon: <Landmark className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/apply?tab=loans",
  },
  {
    id: "apply-card",
    label: "Apply for a Credit Card",
    icon: <CreditCard className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/apply?tab=cards",
  },
];

const SUPPORT_ITEMS: readonly MenuRowItem[] = [
  {
    id: "contact-support",
    label: "Contact Solarity CU",
    icon: <PhoneCall className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/support#contact",
  },
  {
    id: "locations",
    label: "Branch & ATM Locations",
    icon: <MapPin className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/support#locations",
  },
  {
    id: "faqs",
    label: "FAQs & Help Center",
    icon: <CircleHelp className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/support#faqs",
  },
];

const TRANSFERS_ITEMS: readonly MenuRowItem[] = [
  {
    id: "make-transfer",
    label: "Make a Transfer",
    icon: <ArrowUpDown className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    action: "transfer",
  },
  {
    id: "external-transfers",
    label: "External Transfers",
    icon: <ArrowLeftRight className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/transfers?tab=external",
  },
  {
    id: "scheduled-transfers",
    label: "Scheduled Transfers",
    icon: <History className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/transfers?tab=scheduled",
  },
  {
    id: "bill-pay",
    label: "Bill Pay",
    icon: <CircleDollarSign className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/transfers?tab=bill-pay",
  },
  {
    id: "pay-loan",
    label: "Pay Loan with Card or External Account",
    icon: <BadgeDollarSign className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    href: "/dashboard/transfers?tab=pay-loan",
  },
];

interface MenuSectionProps {
  id: string;
  title: string;
  items: readonly MenuRowItem[];
  isExpanded: boolean;
  onToggle: () => void;
  onItemClick: (item: MenuRowItem) => void;
}

function MenuSection({
  id,
  title,
  items,
  isExpanded,
  onToggle,
  onItemClick,
}: MenuSectionProps) {
  return (
    <section aria-labelledby={`${id}-heading`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`${id}-list`}
        className="flex w-full cursor-pointer items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50"
      >
        <span
          id={`${id}-heading`}
          className="text-xs font-semibold tracking-wider text-[#6b7280] uppercase"
        >
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-[#6b7280] transition-transform duration-200 ${
            isExpanded ? "" : "-rotate-90"
          }`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {isExpanded && (
        <ul id={`${id}-list`} role="list" className="pb-2">
          {items.map((item) => (
            <li key={item.id}>
              {item.href ? (
                <Link
                  href={item.href}
                  className="flex w-full items-center gap-4 px-5 py-3.5 text-left text-[16px] font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
                >
                  <span className="shrink-0 text-brand-orange">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => onItemClick(item)}
                  className="flex w-full cursor-pointer items-center gap-4 px-5 py-3.5 text-left text-[16px] font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
                >
                  <span className="shrink-0 text-brand-orange">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export interface MobileMenuViewProps {
  username?: string;
  onClose: () => void;
  onSelectAccounts: () => void;
  onSelectTransfer: () => void;
}

/**
 * Full-screen mobile Menu view displayed when the Menu bottom-nav tab is active.
 * Includes Settings/Close header, profile & Sign off bar, and collapsible link groups.
 */
export function MobileMenuView({
  username,
  onClose,
  onSelectAccounts,
  onSelectTransfer,
}: MobileMenuViewProps) {
  const { member, locale, toggleLocale, theme, toggleTheme } =
    useDashboardData();
  const copy = DASHBOARD_COPY[locale];
  const displayName = username ?? member.fullName;
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isAccountsExpanded, setIsAccountsExpanded] = useState(true);

  async function handleSignOut() {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setIsSigningOut(false);
      router.push("/");
      router.refresh();
    }
  }
  const [isTransfersExpanded, setIsTransfersExpanded] = useState(true);
  const [isSelfServiceExpanded, setIsSelfServiceExpanded] = useState(false);
  const [isOpenApplyExpanded, setIsOpenApplyExpanded] = useState(false);
  const [isSupportExpanded, setIsSupportExpanded] = useState(false);

  function handleItemClick(item: MenuRowItem) {
    if (item.action === "accounts") {
      onSelectAccounts();
    } else if (item.action === "transfer") {
      onSelectTransfer();
    }
  }

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Top header */}
      <header className="shrink-0 border-b border-slate-200 bg-white">
        <div className="flex h-[60px] items-center justify-between px-4">
          <Link
            href="/dashboard/settings"
            aria-label="Settings"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#374151] transition-colors hover:bg-slate-100 hover:text-[#1c1c1e]"
          >
            <Settings
              className="h-[22px] w-[22px]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>

          <h1 className="text-[18px] font-bold text-[#1c1c1e]">
            {copy.menuTitle}
          </h1>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#374151] transition-colors hover:bg-slate-100 hover:text-[#1c1c1e]"
          >
            <X
              className="h-[22px] w-[22px]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      {/* Profile & Sign off row */}
      <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <CircleUserRound
            className="h-[22px] w-[22px] shrink-0 text-[#374151]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="truncate text-[15px] font-bold text-[#1c1c1e]">
            {displayName}
          </span>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="shrink-0 cursor-pointer text-[15px] font-semibold text-brand-orange transition-colors hover:text-brand-orange-hover disabled:opacity-50"
        >
          {copy.signOff}
        </button>
      </div>

      {/* Quick Language & Theme bar on mobile */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
        <button
          type="button"
          onClick={toggleLocale}
          className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
        >
          {locale === "en" ? "Español" : "English"}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          aria-pressed={theme === "dark"}
          className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1c1c1e] transition-colors hover:bg-slate-50"
        >
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </div>

      {/* Scrollable menu sections */}
      <div className="flex-1 divide-y divide-slate-200 overflow-y-auto">
        <MenuSection
          id="mobile-menu-accounts"
          title="Accounts"
          items={ACCOUNTS_ITEMS}
          isExpanded={isAccountsExpanded}
          onToggle={() => setIsAccountsExpanded((prev) => !prev)}
          onItemClick={handleItemClick}
        />

        <MenuSection
          id="mobile-menu-transfers"
          title="Transfers & Payments"
          items={TRANSFERS_ITEMS}
          isExpanded={isTransfersExpanded}
          onToggle={() => setIsTransfersExpanded((prev) => !prev)}
          onItemClick={handleItemClick}
        />

        <MenuSection
          id="mobile-menu-self-service"
          title="Self-Service"
          items={SELF_SERVICE_ITEMS}
          isExpanded={isSelfServiceExpanded}
          onToggle={() => setIsSelfServiceExpanded((prev) => !prev)}
          onItemClick={handleItemClick}
        />

        <MenuSection
          id="mobile-menu-open-apply"
          title="Open & Apply"
          items={OPEN_APPLY_ITEMS}
          isExpanded={isOpenApplyExpanded}
          onToggle={() => setIsOpenApplyExpanded((prev) => !prev)}
          onItemClick={handleItemClick}
        />

        <MenuSection
          id="mobile-menu-support"
          title="Support"
          items={SUPPORT_ITEMS}
          isExpanded={isSupportExpanded}
          onToggle={() => setIsSupportExpanded((prev) => !prev)}
          onItemClick={handleItemClick}
        />
      </div>
    </div>
  );
}
