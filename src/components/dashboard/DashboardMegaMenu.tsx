"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { X } from "lucide-react";

export interface DashboardMenuItem {
  label: string;
  href: string;
  icon: ReactNode;
}

export interface DashboardMegaMenuProps {
  id: string;
  title: string;
  items: readonly DashboardMenuItem[];
  onClose: () => void;
}

/**
 * Full-width dropdown panel displayed directly beneath the dashboard navbar.
 * Features a top-left title, right close button, vertical icon-link list,
 * and an orange accent bar along the bottom edge.
 */
export function DashboardMegaMenu({
  id,
  title,
  items,
  onClose,
}: DashboardMegaMenuProps) {
  return (
    <div
      id={id}
      className="absolute top-full right-0 left-0 z-50 border-t border-slate-200 border-b-[3px] border-b-[#f47b34] bg-white shadow-lg"
    >
      <div className="mx-auto w-full max-w-[960px] px-6 py-8">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-[#1c1c1e]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title} menu`}
            className="cursor-pointer rounded-md p-1 text-[#4b5563] transition-colors hover:bg-slate-100 hover:text-[#1c1c1e]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <ul role="menu" aria-label={title} className="space-y-1">
          {items.map((item) => (
            <li key={item.label} role="none">
              <Link
                href={item.href}
                role="menuitem"
                onClick={onClose}
                className="inline-flex items-center gap-3.5 rounded-md py-2.5 pr-4 text-[15px] font-normal text-[#374151] transition-colors hover:text-[#c46326]"
              >
                <span className="shrink-0 text-[#d97736]" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
