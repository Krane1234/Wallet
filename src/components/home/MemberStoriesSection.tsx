import type { ReactNode } from "react";
import Link from "next/link";
import { MemberStoriesCarousel } from "./MemberStoriesCarousel";
import type { MemberStoryItem } from "./MemberStoryCard";

const DEFAULT_STORIES: readonly MemberStoryItem[] = [
  {
    id: "first-home-savings",
    category: "MEMBER STORIES",
    title: "Building savings for a first home",
    excerpt:
      "Saving for a down payment takes steady planning and clear guidance. Hear how Elena reached her milestone faster with Solarity CU.",
    href: "#story-first-home",
    imageAlt: "Video: Building savings for a first home",
    accentBgClass: "bg-gradient-to-br from-slate-200 via-sky-100 to-teal-100",
    youtubeId: "KQAoCPL4YMw",
  },
  {
    id: "local-business-growth",
    category: "MEMBER STORIES",
    title: "Growing a neighborhood business with confidence",
    excerpt:
      "Managing cash flow can feel overwhelming when expanding a team. See how Marcus streamlined everyday finances with Solarity CU.",
    href: "#story-business-growth",
    imageAlt: "Video: Growing a neighborhood business with confidence",
    accentBgClass:
      "bg-gradient-to-br from-orange-100 via-amber-50 to-slate-200",
    youtubeId: "J0KnTZIc8W4",
  },
  {
    id: "retirement-planning",
    category: "MEMBER STORIES",
    title: "Planning ahead for a stress-free retirement",
    excerpt:
      "Important life transitions deserve straightforward support. Learn how David and Priya built a steady financial plan with Solarity CU.",
    href: "#story-retirement",
    imageAlt: "Video: Planning ahead for a stress-free retirement",
    accentBgClass: "bg-gradient-to-br from-teal-100 via-slate-100 to-sky-100",
    youtubeId: "qTXffLXHhUA",
  },
  {
    id: "family-vehicle-financing",
    category: "MEMBER STORIES",
    title: "Financing a reliable family vehicle",
    excerpt:
      "Comparing auto rates shouldn't slow you down. Discover how Jordan locked in a comfortable monthly payment with Solarity CU.",
    href: "#story-family-vehicle",
    imageAlt: "Video: Financing a reliable family vehicle",
    accentBgClass: "bg-gradient-to-br from-sky-100 via-slate-100 to-indigo-100",
    youtubeId: "yv6f3QZE1aI",
  },
  {
    id: "side-project-storefront",
    category: "MEMBER STORIES",
    title: "Turning a side project into a storefront",
    excerpt:
      "Going from weekend orders to a full retail space takes the right banking tools. See how Nadia scaled up with Solarity CU.",
    href: "#story-storefront",
    imageAlt: "Video: Turning a side project into a storefront",
    accentBgClass:
      "bg-gradient-to-br from-amber-100 via-orange-50 to-stone-200",
    youtubeId: "FDEAxpAhAgY",
  },
  {
    id: "debt-payoff-plan",
    category: "MEMBER STORIES",
    title: "Paying down debt with a clearer plan",
    excerpt:
      "Consolidating high-interest balances can free up room to breathe. Hear how Samuel regained control of his budget with Solarity CU.",
    href: "#story-debt-plan",
    imageAlt: "Video: Paying down debt with a clearer plan",
    accentBgClass:
      "bg-gradient-to-br from-emerald-100 via-teal-50 to-slate-200",
    youtubeId: "6ppV1Z3NzQo",
  },
  {
    id: "college-tuition-savings",
    category: "MEMBER STORIES",
    title: "Saving early for college tuition",
    excerpt:
      "Small monthly deposits add up faster than expected. Learn how Hannah prepared for education milestones with Solarity CU.",
    href: "#story-college-savings",
    imageAlt: "Video: Saving early for college tuition",
    accentBgClass: "bg-gradient-to-br from-purple-100 via-pink-50 to-slate-100",
    youtubeId: "vDTPOOmLBJk",
  },
  {
    id: "home-equity-upgrade",
    category: "MEMBER STORIES",
    title: "Upgrading a family home with equity",
    excerpt:
      "A smart renovation can boost both comfort and value. Find out how Kevin and Mei funded their kitchen remodel with Solarity CU.",
    href: "#story-home-equity",
    imageAlt: "Video: Upgrading a family home with equity",
    accentBgClass: "bg-gradient-to-br from-rose-100 via-amber-50 to-slate-200",
    youtubeId: "_GpIzOV5JnA",
  },
];

export interface MemberStoriesSectionProps {
  heading?: string;
  stories?: readonly MemberStoryItem[];
  ctaLabel?: string;
  ctaHref?: string;
  children?: ReactNode;
}

/**
 * Full-width 830px white section showcasing an 8-card carousel of Solarity CU member stories,
 * displaying 3 cards at a time with 39x46 arrow buttons at both ends.
 */
export function MemberStoriesSection({
  heading = "Stories from our awesome members",
  stories = DEFAULT_STORIES,
  ctaLabel = "Watch more stories",
  ctaHref = "#member-stories",
  children,
}: MemberStoriesSectionProps) {
  return (
    <section
      id="member-stories"
      aria-labelledby="member-stories-heading"
      className="min-h-[830px] w-full bg-surface-card pt-16 pb-16 sm:pt-20"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <h2
          id="member-stories-heading"
          className="text-center text-[30px] font-bold tracking-tight text-[#22252A]"
        >
          {heading}
        </h2>

        <MemberStoriesCarousel stories={stories} />

        {children && <div className="mt-10">{children}</div>}

        <div className="mt-10 flex justify-center">
          <Link
            href={ctaHref}
            className="inline-flex h-[46px] w-[181px] items-center justify-center rounded-lg bg-brand-orange text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-orange-hover"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
