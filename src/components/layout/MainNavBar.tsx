"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Lock, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { getButtonClasses } from "@/components/ui/Button";
import { LoginModal } from "@/components/home/LoginModal";
import { MobileNavDrawer } from "./MobileNavDrawer";

interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

interface NavGroup {
  id: "personal" | "business" | "discover";
  label: string;
  items: readonly NavDropdownItem[];
}

const NAV_GROUPS: readonly NavGroup[] = [
  {
    id: "personal",
    label: "Personal",
    items: [
      {
        label: "Everyday Checking",
        description: "No monthly fees with direct deposit.",
        href: "#cards-heading",
      },
      {
        label: "High-Yield Savings",
        description: "Earn competitive monthly dividends in USD.",
        href: "#cards-heading",
      },
      {
        label: "Credit Cards",
        description: "Cash-back and low-rate everyday cards.",
        href: "#cards-heading",
      },
      {
        label: "Home & Auto Loans",
        description: "Flexible financing built for members.",
        href: "#cards-heading",
      },
    ],
  },
  {
    id: "business",
    label: "Business",
    items: [
      {
        label: "Business Checking",
        description: "Simple accounts for growing local teams.",
        href: "#cards-heading",
      },
      {
        label: "Cash Management",
        description: "Track payables, payroll, and reserves.",
        href: "#cards-heading",
      },
      {
        label: "Merchant Services",
        description: "Accept card and online payments reliably.",
        href: "#cards-heading",
      },
      {
        label: "Commercial Lending",
        description: "Equipment and expansion credit options.",
        href: "#cards-heading",
      },
    ],
  },
  {
    id: "discover",
    label: "Discover",
    items: [
      {
        label: "Financial Education",
        description: "Guides for budgeting, saving, and credit.",
        href: "#cards-heading",
      },
      {
        label: "Rates & Calculators",
        description: "Compare savings APYs and loan estimates.",
        href: "#cards-heading",
      },
      {
        label: "Security Center",
        description: "Tools to help protect your accounts.",
        href: "#cards-heading",
      },
      {
        label: "Member Benefits",
        description: "Exclusive perks for Solarity CU members.",
        href: "#cards-heading",
      },
    ],
  },
];

function DropdownCaret({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      viewBox="0 0 10 5"
      fill="currentColor"
      aria-hidden="true"
      className={`h-[5px] w-[10px] shrink-0 translate-y-[1.5px] transition-transform duration-200 ${
        isOpen ? "rotate-180 text-brand-orange" : "text-stone-300"
      }`}
    >
      <path d="M0 0L5 5L10 0H0Z" />
    </svg>
  );
}

/**
 * Primary white navigation bar (101px height) with Solarity CU logo,
 * accessible dropdown menus, Join/Login actions, and a responsive mobile menu.
 * Login opens a modal overlay rather than navigating to a separate page.
 */
export function MainNavBar() {
  const [openMenuId, setOpenMenuId] = useState<NavGroup["id"] | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenuId(null);
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function toggleDesktopMenu(groupId: NavGroup["id"]) {
    setOpenMenuId((prev) => (prev === groupId ? null : groupId));
  }

  function openLogin() {
    setIsMobileMenuOpen(false);
    setIsLoginOpen(true);
  }

  return (
    <>
      <div
        ref={navRef}
        className="relative w-full border-t-8 border-t-brand-blue border-b border-border-default bg-surface-card shadow-xs"
      >
        <div className="flex h-[64px] w-full items-center px-4 lg:h-auto lg:min-h-[101px] lg:pl-[90px] lg:pr-[90px]">
          <div className="flex w-full items-center justify-between gap-4">
            {/* Left: Mobile Hamburger + Single Logo + Desktop Dropdown Navigation */}
            <div className="flex items-center gap-3 lg:gap-0">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-main-menu"
                aria-label="Toggle navigation menu"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#22252A] transition-colors hover:bg-slate-100 lg:hidden"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 text-[#22252A]" aria-hidden="true" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-[18px] w-[27px] flex-col justify-between"
                  >
                    <span className="block h-[4px] w-[27px] bg-[#22252A]" />
                    <span className="block h-[4px] w-[27px] bg-[#22252A]" />
                    <span className="block h-[4px] w-[27px] bg-[#22252A]" />
                  </span>
                )}
              </button>

              <Link
                href="/"
                aria-label="Solarity Credit Union home"
                className="shrink-0 rounded-md focus-visible:outline-offset-4"
              >
                <BrandLogo
                  size="md"
                  className="origin-left scale-90 lg:scale-100"
                />
              </Link>

              <nav
                aria-label="Main navigation"
                className="ml-[45px] hidden items-center gap-7 lg:flex"
              >
                {NAV_GROUPS.map((group) => {
                  const isOpen = openMenuId === group.id;
                  const menuId = `desktop-menu-${group.id}`;

                  return (
                    <div key={group.id} className="relative">
                      <button
                        type="button"
                        onClick={() => toggleDesktopMenu(group.id)}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        aria-controls={menuId}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md py-2 text-sm leading-none font-semibold transition-colors hover:text-brand-orange ${
                          isOpen ? "text-brand-orange" : "text-text-primary"
                        }`}
                      >
                        <span>{group.label}</span>
                        <DropdownCaret isOpen={isOpen} />
                      </button>

                      {isOpen && (
                        <div
                          id={menuId}
                          role="menu"
                          aria-label={`${group.label} links`}
                          className="absolute top-full left-0 z-40 mt-3 w-72 rounded-xl border border-border-default bg-surface-card p-2 shadow-lg"
                        >
                          {group.items.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              role="menuitem"
                              onClick={() => setOpenMenuId(null)}
                              className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-orange-soft"
                            >
                              <span className="block text-sm font-semibold text-text-primary">
                                {item.label}
                              </span>
                              <span className="mt-0.5 block text-xs text-text-secondary">
                                {item.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Right: Actions (Join hidden on mobile navbar, Login always visible) */}
            <div className="flex items-center gap-3">
              <span className="hidden lg:inline-flex">
                <Link
                  href="#join"
                  className={getButtonClasses({
                    variant: "outline",
                    size: "md",
                    className:
                      "border-brand-orange/70 px-5 hover:bg-brand-orange-soft",
                  })}
                >
                  Join
                </Link>
              </span>
              <button
                type="button"
                onClick={openLogin}
                className={getButtonClasses({
                  variant: "primary",
                  size: "md",
                  className: "h-9 px-3.5 lg:h-10 lg:px-5",
                })}
              >
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Login</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <MobileNavDrawer
            navGroups={NAV_GROUPS}
            onClose={() => setIsMobileMenuOpen(false)}
          />
        )}
      </div>

      {/* Login modal – rendered via portal over the home page */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
