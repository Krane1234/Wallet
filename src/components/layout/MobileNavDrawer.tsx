"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

type Locale = "en" | "es";

export interface MobileNavItem {
  label: string;
  description: string;
  href: string;
}

export interface MobileNavGroup {
  id: "personal" | "business" | "discover";
  label: string;
  items: readonly MobileNavItem[];
}

export interface MobileNavDrawerProps {
  navGroups: readonly MobileNavGroup[];
  onClose: () => void;
  onSearch?: (query: string) => void;
}

interface DrawerUtilityCopy {
  navAriaLabel: string;
  aboutUs: string;
  contactUs: string;
  locations: string;
  toggleLanguageLabel: string;
  toggleLanguageAriaLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearchLabel: string;
  searchFeedback: (query: string) => string;
}

const UTILITY_COPY: Record<Locale, DrawerUtilityCopy> = {
  en: {
    navAriaLabel: "Mobile utility navigation",
    aboutUs: "About us",
    contactUs: "Contact us",
    locations: "Locations and ATMs",
    toggleLanguageLabel: "Español",
    toggleLanguageAriaLabel: "Switch language to Spanish",
    searchLabel: "Search Solarity CU",
    searchPlaceholder: "Search",
    clearSearchLabel: "Clear search",
    searchFeedback: (query) =>
      `Search for "${query}" will connect to site results once pages are added.`,
  },
  es: {
    navAriaLabel: "Navegación de utilidades móvil",
    aboutUs: "Nosotros",
    contactUs: "Contáctanos",
    locations: "Sucursales y cajeros",
    toggleLanguageLabel: "English",
    toggleLanguageAriaLabel: "Cambiar idioma a inglés",
    searchLabel: "Buscar en Solarity CU",
    searchPlaceholder: "Buscar",
    clearSearchLabel: "Limpiar búsqueda",
    searchFeedback: (query) =>
      `La búsqueda de "${query}" se conectará a los resultados cuando se agreguen las páginas.`,
  },
};

function RightTriangleCaret({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      viewBox="0 0 6 10"
      fill="currentColor"
      aria-hidden="true"
      className={`h-[10px] w-[6px] shrink-0 transition-transform duration-200 ${
        isOpen ? "rotate-90 text-brand-orange" : "text-stone-300"
      }`}
    >
      <path d="M0.5 0L5.5 5L0.5 10V0Z" />
    </svg>
  );
}

/**
 * Full-width mobile navigation drawer shown beneath the 64px mobile navbar.
 * Top white panel hosts Personal/Business/Discover accordions and Join button;
 * bottom Brand Blue panel hosts utility links, language toggle, and search.
 */
export function MobileNavDrawer({
  navGroups,
  onClose,
  onSearch,
}: MobileNavDrawerProps) {
  const [openGroupId, setOpenGroupId] = useState<MobileNavGroup["id"] | null>(
    null
  );
  const [locale, setLocale] = useState<Locale>("en");
  const [query, setQuery] = useState("");
  const [lastSubmittedQuery, setLastSubmittedQuery] = useState<string | null>(
    null
  );
  const searchInputId = useId();
  const copy = UTILITY_COPY[locale];

  function toggleGroup(groupId: MobileNavGroup["id"]) {
    setOpenGroupId((prev) => (prev === groupId ? null : groupId));
  }

  function handleLanguageToggle() {
    setLocale((prev) => (prev === "en" ? "es" : "en"));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setLastSubmittedQuery(null);
      return;
    }

    if (onSearch) {
      onSearch(trimmed);
    }
    setLastSubmittedQuery(trimmed);
  }

  function handleClear() {
    setQuery("");
    setLastSubmittedQuery(null);
  }

  return (
    <div
      id="mobile-main-menu"
      className="border-t border-border-default bg-surface-card shadow-md lg:hidden"
    >
      {/* Top white section: accordion rows + Join button */}
      <nav aria-label="Mobile navigation">
        <div className="divide-y divide-border-default border-b border-border-default">
          {navGroups.map((group) => {
            const isOpen = openGroupId === group.id;
            const panelId = `mobile-menu-panel-${group.id}`;

            return (
              <div key={group.id}>
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left text-base font-bold text-text-primary transition-colors hover:bg-slate-50"
                >
                  <span>{group.label}</span>
                  <RightTriangleCaret isOpen={isOpen} />
                </button>

                {isOpen && (
                  <ul id={panelId} className="space-y-1 bg-slate-50 px-6 pb-4">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="block rounded-md px-2 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-brand-orange-soft hover:text-text-primary"
                        >
                          <span className="block font-semibold text-text-primary">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-xs font-normal text-text-secondary">
                            {item.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        <div className="px-6 py-5">
          <Link
            href="#join"
            onClick={onClose}
            className="inline-flex h-[46px] w-full items-center justify-center rounded-lg border border-brand-orange bg-surface-card text-sm font-bold text-text-primary transition-colors hover:bg-brand-orange-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          >
            Join
          </Link>
        </div>
      </nav>

      {/* Bottom Brand Blue section: utility links, language toggle, search */}
      <div className="bg-brand-blue px-8 py-8 text-white">
        <nav
          aria-label={copy.navAriaLabel}
          className="flex flex-col items-start gap-6 text-[16px] font-medium"
        >
          <Link
            href="#about"
            onClick={onClose}
            className="text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {copy.aboutUs}
          </Link>
          <Link
            href="#contact"
            onClick={onClose}
            className="text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {copy.contactUs}
          </Link>
          <Link
            href="#locations"
            onClick={onClose}
            className="text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {copy.locations}
          </Link>
          <button
            type="button"
            onClick={handleLanguageToggle}
            aria-label={copy.toggleLanguageAriaLabel}
            className="cursor-pointer text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {copy.toggleLanguageLabel}
          </button>
        </nav>

        <form role="search" onSubmit={handleSubmit} className="relative mt-7 w-full">
          <label htmlFor={searchInputId} className="sr-only">
            {copy.searchLabel}
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-700"
            aria-hidden="true"
          />
          <input
            id={searchInputId}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (lastSubmittedQuery !== null) {
                setLastSubmittedQuery(null);
              }
            }}
            placeholder={copy.searchPlaceholder}
            className="h-[44px] w-full rounded-lg bg-white pl-10 pr-9 text-sm font-normal text-text-primary placeholder:font-normal placeholder:text-slate-600 transition-shadow focus:ring-2 focus:ring-white/70 focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              aria-label={copy.clearSearchLabel}
              className="absolute top-1/2 right-2.5 inline-flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-text-primary"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </form>

        {lastSubmittedQuery && (
          <p aria-live="polite" className="mt-2.5 text-xs font-normal text-white/90">
            {copy.searchFeedback(lastSubmittedQuery)}
          </p>
        )}
      </div>
    </div>
  );
}
