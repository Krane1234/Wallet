import type { ReactNode } from "react";
import { OfferCard } from "./OfferCard";
import type { OfferCardItem } from "./OfferCard";

const DEFAULT_OFFERS: readonly OfferCardItem[] = [
  {
    id: "solarity-savers",
    titleLines: ["Solarity", "Savers"],
    rateLabel: "Rates up to",
    rateBps: 500,
    rateType: "APY",
    footnoteNumber: 1,
    bgClass: "bg-brand-orange",
    href: "#offer-solarity-savers",
  },
  {
    id: "auto-loans",
    titleLines: ["Auto", "Loans"],
    rateLabel: "Rates as low as",
    rateBps: 523,
    rateType: "APR",
    footnoteNumber: 2,
    bgClass: "bg-brand-blue",
    heightClass: "sm:h-[331px]",
    href: "#offer-auto-loans",
  },
  {
    id: "bonus-savings",
    titleLines: ["Bonus", "Savings"],
    rateLabel: "Rates up to",
    rateBps: 305,
    rateType: "APY",
    footnoteNumber: 3,
    bgClass: "bg-[#52B53D]",
    href: "#offer-bonus-savings",
  },
  {
    id: "home-equity-line",
    titleLines: ["Home equity", "line"],
    rateLabel: "Rates as low as",
    rateBps: 725,
    rateType: "APR",
    footnoteNumber: 4,
    bgClass: "bg-[#A80077]",
    href: "#offer-home-equity-line",
  },
];

export interface FeaturedDealsSectionProps {
  heading?: string;
  offers?: readonly OfferCardItem[];
  children?: ReactNode;
}

/**
 * Full-width 765px section featuring a centered header, intro copy,
 * and a 4-column grid of clickable promotional rate offer cards.
 */
export function FeaturedDealsSection({
  heading = "Limited-time deals on loans and savings accounts",
  offers = DEFAULT_OFFERS,
  children,
}: FeaturedDealsSectionProps) {
  return (
    <section
      id="featured-deals"
      aria-labelledby="featured-deals-heading"
      className="min-h-[765px] w-full bg-[#F1EFEC] pt-16 pb-16 sm:pt-20"
    >
      <div className="w-full px-4 sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        <h2
          id="featured-deals-heading"
          className="text-center text-[30px] font-bold tracking-tight text-[#22252A]"
        >
          {heading}
        </h2>

        <p className="mx-auto mt-4 min-h-[48px] max-w-[870px] text-center text-base leading-6 font-bold text-[#22252A]">
          Whether you&rsquo;re a longtime member or just getting to know
          SOLARITY, these special offers are here to help you save more, gain
          confidence and make the most of your money.{" "}
          <strong className="font-bold">Click the offer cards below</strong> to
          learn more and score a great deal today.
        </p>

        <div className="mx-auto mt-12 flex flex-wrap items-start justify-center gap-6 lg:gap-[61px]">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>

        {children && <div className="mt-10">{children}</div>}

        <p className="mx-auto mt-10 max-w-4xl text-center text-xs leading-relaxed text-text-secondary">
          *Annual Percentage Yield (APY) and Annual Percentage Rate (APR)
          effective 12.10.26. Rates and terms subject to change at any time.
          Fees may reduce earnings.
        </p>
      </div>
    </section>
  );
}
