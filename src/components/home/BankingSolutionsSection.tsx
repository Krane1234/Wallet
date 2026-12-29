import { FeatureHighlightCard } from "./FeatureHighlightCard";
import type { FeatureHighlightItem } from "./FeatureHighlightCard";
import { SolarityDebitCardArt } from "./SolarityDebitCardArt";
import { assetPath } from "@/lib/assetPath";

const DEFAULT_FEATURES: readonly FeatureHighlightItem[] = [
  {
    id: "home-loans",
    title: "Home Loans",
    descriptionBeforeLink:
      "Our dedicated mortgage specialists help you compare clear options built around your timeline and budget. Move forward with a ",
    linkText: "home loan",
    linkHref: "#home-loans",
    descriptionAfterLink: " designed to fit your plans with no surprises.",
    imageSrc: assetPath("/images/features/feature-1.webp"),
    imageAlt:
      "Smiling couple sitting on a sunny front porch beside blooming blue hydrangeas",
    placeholderBgClass: "bg-gradient-to-br from-slate-200 via-sky-100 to-teal-100",
  },
  {
    id: "auto-vehicle-loans",
    title: "Auto & Vehicle Loans",
    descriptionBeforeLink:
      "Whether you're buying a new commuter car or refinancing your current ride, our straightforward ",
    linkText: "auto loans",
    linkHref: "#auto-rv-loans",
    descriptionAfterLink:
      " offer competitive USD rates and flexible monthly terms.",
    imageSrc: assetPath("/images/features/feature-2.jpg"),
    imageAlt:
      "Travel trailer and pickup truck parked at a scenic mountain overlook at sunset",
    placeholderBgClass:
      "bg-gradient-to-br from-orange-100 via-amber-50 to-slate-200",
  },
  {
    id: "checking-and-savings",
    title: "Everyday Checking & Savings",
    descriptionBeforeLink:
      "Keep daily spending simple and grow your balance faster with transparent accounts and modern tools. Explore ",
    linkText: "personal banking",
    linkHref: "#personal-banking",
    descriptionAfterLink:
      " made to support your goals every day of the year.",
    customMedia: <SolarityDebitCardArt />,
    imageAlt: "Solarity Credit Union orange contactless debit card",
    placeholderBgClass:
      "bg-gradient-to-br from-teal-100 via-slate-100 to-sky-100",
  },
  {
    id: "business-banking",
    title: "Business Banking",
    descriptionBeforeLink:
      "From local shops to growing teams, get dependable accounts, card payments, and cash flow support with ",
    linkText: "business banking",
    linkHref: "#business-banking",
    descriptionAfterLink:
      " tailored to keep your operations running smoothly.",
    imageSrc: assetPath("/images/features/feature-4.webp"),
    imageAlt:
      "Tree-lined residential neighborhood with two-story homes under a clear blue sky",
    placeholderBgClass:
      "bg-gradient-to-br from-sky-100 via-slate-100 to-indigo-100",
  },
];

export interface BankingSolutionsSectionProps {
  items?: readonly FeatureHighlightItem[];
}

/**
 * Full-width 1061px white section presenting a 2x2 grid of banking highlights.
 * Images are 525x225px with 159px horizontal gap and 305px vertical image-to-image spacing.
 */
export function BankingSolutionsSection({
  items = DEFAULT_FEATURES,
}: BankingSolutionsSectionProps) {
  return (
    <section
      id="banking-solutions"
      aria-label="Solarity CU banking solutions"
      className="min-h-[1061px] w-full bg-surface-card py-[50px]"
    >
      <div className="w-full px-4 sm:px-6">
        <div className="mx-auto grid max-w-[1209px] grid-cols-1 justify-items-center gap-y-12 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-[159px] xl:gap-y-[100px]">
          {items.map((item) => (
            <FeatureHighlightCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
