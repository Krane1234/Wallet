import Link from "next/link";
import { formatApyFromBps } from "@/lib/money";

export interface OfferCardItem {
  id: string;
  titleLines: readonly [string, string];
  rateLabel: string;
  rateBps: number;
  rateType: "APY" | "APR";
  footnoteNumber: number;
  bgClass: string;
  heightClass?: string;
  href: string;
}

export interface OfferCardProps {
  offer: OfferCardItem;
}

/**
 * Clickable promotional rate card used inside the Featured Deals section.
 * Renders as a centered compact 299x146px card on mobile with inline APY/APR
 * and expands to the tall vertical desktop card on sm+ screens.
 */
export function OfferCard({ offer }: OfferCardProps) {
  const formattedDigits = formatApyFromBps(offer.rateBps).slice(0, -1);
  const heightClass = offer.heightClass ?? "sm:h-[378px]";

  return (
    <Link
      href={offer.href}
      className={`group flex h-[146px] w-[299px] max-w-full shrink-0 flex-col items-center justify-center rounded-lg px-5 py-3.5 text-center text-white shadow-[8px_8px_16px_rgba(0,0,0,0.28)] transition-shadow duration-200 hover:shadow-[10px_12px_22px_rgba(0,0,0,0.34)] focus-visible:shadow-[10px_12px_22px_rgba(0,0,0,0.34)] sm:w-[247px] sm:justify-between sm:px-6 sm:py-6 ${heightClass} ${offer.bgClass}`}
    >
      {/* Title: single centered line on mobile, 2 stacked lines on desktop */}
      <h3 className="flex flex-row flex-wrap items-center justify-center gap-1.5 text-[20px] leading-tight font-bold sm:min-h-[64px] sm:flex-col sm:gap-0 sm:text-[28px]">
        <span>{offer.titleLines[0]}</span>
        <span>{offer.titleLines[1]}</span>
      </h3>

      {/* Rate block */}
      <div className="flex flex-col items-center sm:my-4">
        <p className="mt-1 text-xs font-medium text-white/95 sm:mt-0 sm:text-[15px]">
          {offer.rateLabel}
        </p>

        <p
          className="mt-1.5 flex items-baseline justify-center tabular-nums sm:mt-3"
          aria-label={`${formattedDigits}% ${offer.rateType}`}
        >
          <span className="text-[26px] leading-none font-bold tracking-tight sm:text-[54px]">
            {formattedDigits}
          </span>
          <span className="ml-0.5 text-sm leading-none font-bold sm:text-[32px]">
            %
          </span>
          {/* Mobile-only inline APY/APR */}
          <span className="ml-1 text-sm leading-none font-bold sm:hidden">
            {offer.rateType}
            <sup className="ml-0.5 text-[9px] font-bold">
              {offer.footnoteNumber}
            </sup>
          </span>
        </p>

        {/* Desktop-only stacked APY/APR */}
        <p className="hidden sm:mt-5 sm:block sm:text-[28px] sm:leading-none sm:font-bold">
          {offer.rateType}
          <sup className="ml-0.5 text-sm font-bold">{offer.footnoteNumber}</sup>
        </p>
      </div>

      {/* View offer link */}
      <span className="mt-2 text-sm font-semibold text-white/95 underline underline-offset-4 transition-colors group-hover:text-white sm:mt-3 sm:text-[15px]">
        &gt; View offer
      </span>
    </Link>
  );
}
