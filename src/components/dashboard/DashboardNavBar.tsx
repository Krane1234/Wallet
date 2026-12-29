"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  CircleUserRound,
  Globe,
  LogOut,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { DashboardMegaMenu } from "./DashboardMegaMenu";
import { DASHBOARD_MEGA_MENUS } from "./dashboardMenuConfig";
import { useDashboardData } from "./DashboardDataContext";
import { DASHBOARD_COPY } from "./dashboardI18n";

type NavItem = {
  id: string;
  label: string;
  href: string;
};

const NAV_ITEMS: readonly NavItem[] = [
  { id: "accounts", label: "Accounts", href: "/dashboard" },
  { id: "transfers", label: "Transfers & Payments", href: "/dashboard#transfers" },
  { id: "open-apply", label: "Open & Apply", href: "/dashboard#open-apply" },
  { id: "self-service", label: "Self-Service", href: "/dashboard#self-service" },
  { id: "messages", label: "Messages & Alerts", href: "/dashboard#messages" },
  { id: "settings", label: "Settings", href: "/dashboard#settings" },
  { id: "support", label: "Support", href: "/dashboard#support" },
];

function resolveActiveNavId(pathname: string | null): string {
  if (!pathname) return "accounts";
  if (pathname.startsWith("/dashboard/transfers")) return "transfers";
  if (pathname.startsWith("/dashboard/messages")) return "messages";
  if (pathname.startsWith("/dashboard/settings")) return "settings";
  if (pathname.startsWith("/dashboard/self-service")) return "self-service";
  if (pathname.startsWith("/dashboard/apply")) return "open-apply";
  if (pathname.startsWith("/dashboard/support")) return "support";
  return "accounts";
}

interface DashboardNavBarProps {
  activeId?: string;
  username?: string;
}

/**
 * Centered white horizontal navigation bar (135px) for the authenticated dashboard.
 * Top-right hosts profile and utility icons; bottom row hosts centered tab links
 * with full-width dropdown mega-menus for every section.
 */
export function DashboardNavBar({
  activeId,
  username,
}: DashboardNavBarProps) {
  const { member, theme, toggleTheme, locale, toggleLocale } =
    useDashboardData();
  const copy = DASHBOARD_COPY[locale];
  const displayName = username ?? member.fullName;
  const pathname = usePathname();
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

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
  const navLabels: Record<string, string> = {
    accounts: copy.nav.accounts,
    transfers: copy.nav.transfers,
    "open-apply": copy.nav.openApply,
    "self-service": copy.nav.selfService,
    messages: copy.nav.messages,
    settings: copy.nav.settings,
    support: copy.nav.support,
  };
  const resolvedActiveId = activeId ?? resolveActiveNavId(pathname);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [openMobileSubmenuId, setOpenMobileSubmenuId] = useState<string | null>(
    null
  );
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdownId(null);
        setIsMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const activeMegaMenu = openDropdownId
    ? DASHBOARD_MEGA_MENUS[openDropdownId]
    : null;

  return (
    <div
      ref={navRef}
      className="relative w-full bg-[#ffffff] border-b border-border-default"
    >
      <div className="mx-auto flex h-[135px] w-full flex-col justify-between px-4 sm:px-8 lg:w-fit lg:px-0">
        {/* Top row: Solarity logo (aligned with Accounts) + right utility icons */}
        <div className="flex w-full items-center justify-between gap-6 pt-5">
          <Link
            href="/dashboard"
            onClick={() => setOpenDropdownId(null)}
            aria-label="Solarity Credit Union dashboard"
            className="shrink-0 rounded-md focus-visible:outline-offset-4"
          >
            <BrandLogo size="md" variant="default" />
          </Link>

          <div className="flex items-center gap-5 text-[#374151]">
            <Link
              href="/dashboard/settings"
              aria-label="Member profile"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#374151] transition-colors hover:text-[#1c1c1e]"
            >
              <CircleUserRound
                className="h-[19px] w-[19px] shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{displayName}</span>
            </Link>
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={locale === "en" ? copy.toggleToEs : copy.toggleToEn}
              title={locale === "en" ? "Español" : "English"}
              className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-[#1c1c1e]"
            >
              <Globe
                className="h-[19px] w-[19px]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="text-[11px] font-bold uppercase">
                {locale === "en" ? "ES" : "EN"}
              </span>
            </button>
            <Link
              href="/dashboard/notifications"
              aria-label="Notifications"
              className="inline-flex items-center transition-colors hover:text-[#1c1c1e]"
            >
              <Bell
                className="h-[19px] w-[19px]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label={
                theme === "dark" ? copy.lightModeLabel : copy.darkModeLabel
              }
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="inline-flex cursor-pointer items-center transition-colors hover:text-[#1c1c1e]"
            >
              {theme === "dark" ? (
                <Sun
                  className="h-[19px] w-[19px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              ) : (
                <Moon
                  className="h-[19px] w-[19px]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              )}
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              aria-label="Sign out"
              className="inline-flex cursor-pointer items-center transition-colors hover:text-[#1c1c1e] disabled:opacity-50"
            >
              <LogOut
                className="h-[19px] w-[19px]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="flex min-h-[56px] w-full items-center justify-end lg:justify-start">
          {/* Desktop nav tabs */}
        <nav
          aria-label="Dashboard navigation"
          className="hidden lg:flex items-center justify-center gap-7 xl:gap-9 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === resolvedActiveId;
            const hasMenu = Boolean(DASHBOARD_MEGA_MENUS[item.id]);
            const isOpen = openDropdownId === item.id;
            const linkClass = `inline-flex cursor-pointer items-center gap-2 whitespace-nowrap border-b-[3px] py-4 text-[15px] font-normal transition-colors ${
              isOpen
                ? "border-[#f47b34] text-[#c46326]"
                : isActive
                  ? "border-transparent text-[#c46326]"
                  : "border-transparent text-[#1c1c1e] hover:text-[#c46326]"
            }`;

            if (hasMenu) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setOpenDropdownId((prev) =>
                      prev === item.id ? null : item.id
                    )
                  }
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  aria-controls={`dashboard-mega-menu-${item.id}`}
                  className={linkClass}
                >
                  {navLabels[item.id] ?? item.label}
                  <ChevronDown
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setOpenDropdownId(null)}
                className={linkClass}
                aria-current={isActive ? "page" : undefined}
              >
                {navLabels[item.id] ?? item.label}
                <ChevronDown
                  className="h-4 w-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setIsMobileOpen((p) => !p)}
          aria-expanded={isMobileOpen}
          aria-controls="dashboard-mobile-menu"
          aria-label="Toggle dashboard menu"
          className="ml-auto lg:hidden inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#1c1c1e] hover:bg-slate-100 transition-colors"
        >
          {isMobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
        </div>
      </div>

      {/* Desktop full-width mega-menu */}
      {openDropdownId && activeMegaMenu && (
        <div className="hidden lg:block">
          <DashboardMegaMenu
            id={`dashboard-mega-menu-${openDropdownId}`}
            title={activeMegaMenu.title}
            items={activeMegaMenu.items}
            onClose={() => setOpenDropdownId(null)}
          />
        </div>
      )}

      {/* Mobile menu */}
      {isMobileOpen && (
        <nav
          id="dashboard-mobile-menu"
          aria-label="Dashboard mobile navigation"
          className="lg:hidden border-t border-border-default px-4 pb-3"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === resolvedActiveId;
            const submenu = DASHBOARD_MEGA_MENUS[item.id];
            const isSubmenuOpen = openMobileSubmenuId === item.id;

            if (submenu) {
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileSubmenuId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    aria-expanded={isSubmenuOpen}
                    className={`flex w-full cursor-pointer items-center justify-between py-2.5 text-sm font-normal transition-colors ${
                      isSubmenuOpen || isActive
                        ? "text-[#c46326]"
                        : "text-[#1c1c1e] hover:text-[#c46326]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isSubmenuOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                  {isSubmenuOpen && (
                    <ul className="space-y-1 pb-2 pl-3">
                      {submenu.items.map((subItem) => (
                        <li key={subItem.label}>
                          <Link
                            href={subItem.href}
                            onClick={() => {
                              setOpenMobileSubmenuId(null);
                              setIsMobileOpen(false);
                            }}
                            className="inline-flex items-center gap-3 py-2 text-sm font-normal text-[#374151] transition-colors hover:text-[#c46326]"
                          >
                            <span
                              className="shrink-0 text-[#d97736]"
                              aria-hidden="true"
                            >
                              {subItem.icon}
                            </span>
                            <span>{subItem.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`block py-2.5 text-sm font-normal transition-colors ${
                  isActive
                    ? "text-[#c46326]"
                    : "text-[#1c1c1e] hover:text-[#c46326]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
