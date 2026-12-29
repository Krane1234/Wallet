"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeftRight, ChevronUp, Landmark } from "lucide-react";

interface TransferOption {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
}

const INTERNAL_OPTIONS: readonly TransferOption[] = [
  {
    id: "at-solarity",
    label: "At Solarity",
    href: "/dashboard/transfers",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M19 6H9a4 4 0 0 0 0 8h9" />
        <path d="M15 10l4 4-4 4" />
      </svg>
    ),
  },
  {
    id: "other-banks",
    label: "At other banks",
    href: "/dashboard/transfers?tab=external",
    icon: <Landmark className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
  },
];

const OTHER_OPTIONS: readonly TransferOption[] = [
  {
    id: "another-member",
    label: "To another member",
    href: "/dashboard/transfers?tab=external",
    icon: (
      <ArrowLeftRight
        className="h-5 w-5 shrink-0"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    ),
  },
  {
    id: "stop-check",
    label: "Stop check payment",
    href: "/dashboard/transfers?tab=scheduled",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <rect x="3" y="6" width="18" height="11" rx="2" />
        <path d="M7 10h6" />
        <path d="M7 13.5h3" />
        <path d="M14.5 14l4 4" />
        <path d="M18.5 14l-4 4" />
      </svg>
    ),
  },
];

interface TransferSectionProps {
  id: string;
  title: string;
  options: readonly TransferOption[];
  isExpanded: boolean;
  onToggle: () => void;
  className?: string;
}

function TransferSection({
  id,
  title,
  options,
  isExpanded,
  onToggle,
  className = "",
}: TransferSectionProps) {
  return (
    <div className={className}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={id}
        className="mb-3 flex w-full cursor-pointer items-center justify-between py-1 text-left"
      >
        <span className="text-xs font-semibold tracking-wider text-white uppercase drop-shadow-sm">
          {title}
        </span>
        <ChevronUp
          className={`h-5 w-5 text-white drop-shadow-sm transition-transform duration-200 ${
            isExpanded ? "" : "rotate-180"
          }`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {isExpanded && (
        <ul id={id} role="list" className="space-y-3">
          {options.map((option) => (
            <li key={option.id}>
              <Link
                href={option.href}
                className="flex w-full items-center gap-4 rounded-lg bg-white px-4 py-4 text-left text-[15px] font-normal text-[#1c1c1e] shadow-md transition-colors hover:bg-slate-50"
              >
                <span className="shrink-0 text-[#4b5563]">{option.icon}</span>
                <span>{option.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Mobile "Make a transfer" view floating over the dashboard background photo.
 * Matches the two collapsible option groups from the mobile design spec.
 */
export function MobileTransferView() {
  const [isInternalExpanded, setIsInternalExpanded] = useState(true);
  const [isOtherExpanded, setIsOtherExpanded] = useState(true);

  return (
    <section
      aria-label="Make a transfer options"
      className="w-full px-4 pt-6 pb-6"
    >
      <TransferSection
        id="transfer-between-accounts"
        title="Between my accounts"
        options={INTERNAL_OPTIONS}
        isExpanded={isInternalExpanded}
        onToggle={() => setIsInternalExpanded((prev) => !prev)}
      />

      <TransferSection
        id="transfer-other-options"
        title="Other options"
        options={OTHER_OPTIONS}
        isExpanded={isOtherExpanded}
        onToggle={() => setIsOtherExpanded((prev) => !prev)}
        className="mt-7"
      />
    </section>
  );
}
