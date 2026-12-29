"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

type Locale = "en" | "es";

interface UtilityCopy {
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

const COPY: Record<Locale, UtilityCopy> = {
  en: {
    navAriaLabel: "Utility navigation",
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
    navAriaLabel: "Navegación de utilidades",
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

export interface UtilityBarProps {
  onSearch?: (query: string) => void;
}

/**
 * Full-width blue utility navigation strip displayed beneath the announcement banners.
 * Aligns horizontally with AlertBanner using the same 90px desktop padding.
 */
export function UtilityBar({ onSearch }: UtilityBarProps) {
  const [locale, setLocale] = useState<Locale>("en");
  const [query, setQuery] = useState("");
  const [lastSubmittedQuery, setLastSubmittedQuery] = useState<string | null>(
    null
  );
  const searchInputId = useId();
  const copy = COPY[locale];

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
    <div className="flex min-h-[78px] w-full items-center bg-brand-blue py-3 text-white">
      <div className="w-full px-4 sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label={copy.navAriaLabel}
            className="flex flex-wrap items-center gap-6"
          >
            <Link
              href="#about"
              className="text-sm font-medium text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {copy.aboutUs}
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {copy.contactUs}
            </Link>
            <Link
              href="#locations"
              className="text-sm font-medium text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {copy.locations}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-5 sm:flex-nowrap">
            <button
              type="button"
              onClick={handleLanguageToggle}
              aria-label={copy.toggleLanguageAriaLabel}
              className="shrink-0 cursor-pointer text-sm font-medium text-white/95 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {copy.toggleLanguageLabel}
            </button>

            <form
              role="search"
              onSubmit={handleSubmit}
              className="relative w-full sm:w-[206px]"
            >
              <label htmlFor={searchInputId} className="sr-only">
                {copy.searchLabel}
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-600"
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
                className="h-10 w-full rounded-lg bg-white pl-10 pr-9 text-sm text-text-primary placeholder:text-slate-500 transition-shadow focus:ring-2 focus:ring-white/70 focus:outline-none"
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
          </div>
        </div>

        {lastSubmittedQuery && (
          <p
            aria-live="polite"
            className="mt-2 text-right text-xs text-white/90"
          >
            {copy.searchFeedback(lastSubmittedQuery)}
          </p>
        )}
      </div>
    </div>
  );
}
