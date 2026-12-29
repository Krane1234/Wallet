"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { Announcement, AnnouncementVariant } from "@/types/banking";

interface VariantStyle {
  container: string;
  button: string;
  iconBorder: string;
  panel: string;
  link: string;
  collapsedHeight: string;
}

const VARIANT_STYLES: Record<AnnouncementVariant, VariantStyle> = {
  slate: {
    container: "bg-brand-slate text-white",
    button: "text-white hover:text-slate-200",
    iconBorder: "border-white/70",
    panel: "text-slate-100",
    link: "text-amber-300 underline underline-offset-2 hover:text-amber-200",
    collapsedHeight: "min-h-[85px] py-3",
  },
  amber: {
    container: "bg-brand-amber text-text-primary",
    button: "text-text-primary hover:text-slate-700",
    iconBorder: "border-text-primary/70",
    panel: "text-text-primary",
    link: "text-brand-blue-dark underline underline-offset-2 hover:text-brand-blue",
    collapsedHeight: "min-h-[65px] py-2.5",
  },
  teal: {
    container: "bg-brand-teal text-white",
    button: "text-white hover:text-teal-50",
    iconBorder: "border-white/80",
    panel: "text-white/95",
    link: "text-white underline underline-offset-2 hover:text-teal-100",
    collapsedHeight: "min-h-[65px] py-2.5",
  },
};

export interface AlertBannerProps {
  announcement: Announcement;
  defaultExpanded?: boolean;
}

/**
 * Expandable top-of-page announcement strip used for member notices and alerts.
 */
export function AlertBanner({
  announcement,
  defaultExpanded = false,
}: AlertBannerProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const panelId = useId();
  const styles = VARIANT_STYLES[announcement.variant];

  return (
    <div
      role="region"
      aria-label={announcement.title}
      className={`flex flex-col justify-center transition-[min-height] duration-200 ${
        isExpanded ? "min-h-[129px] py-4" : styles.collapsedHeight
      } ${styles.container}`}
    >
      <div className="w-full px-4 sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold leading-snug">
            {announcement.title}
          </p>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 text-xs font-semibold transition-colors sm:text-sm ${styles.button}`}
          >
            <span>{isExpanded ? "Hide" : "Show"}</span>
            <span
              className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${styles.iconBorder}`}
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isExpanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </span>
          </button>
        </div>

        {isExpanded && (
          <div id={panelId} className={`mt-2.5 ${styles.panel}`}>
            <div className="flex flex-col gap-2 text-sm leading-relaxed sm:flex-row sm:items-center sm:justify-between">
              <p>{announcement.details}</p>
              {announcement.actionLabel && announcement.actionHref && (
                <Link
                  href={announcement.actionHref}
                  className={`shrink-0 font-semibold ${styles.link}`}
                >
                  {announcement.actionLabel}
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
