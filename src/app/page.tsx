import type { Announcement } from "@/types/banking";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { MainNavBar } from "@/components/layout/MainNavBar";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickHelpSection } from "@/components/home/QuickHelpSection";
import { MemberBenefitsSection } from "@/components/home/MemberBenefitsSection";
import { FeaturedDealsSection } from "@/components/home/FeaturedDealsSection";
import { MemberStoriesSection } from "@/components/home/MemberStoriesSection";
import { CommunityPrideSection } from "@/components/home/CommunityPrideSection";
import { BranchShowcaseSection } from "@/components/home/BranchShowcaseSection";
import { HelpfulArticlesSection } from "@/components/home/HelpfulArticlesSection";
import { MembershipPerksSection } from "@/components/home/MembershipPerksSection";
import { MountainBannerSection } from "@/components/home/MountainBannerSection";
import { BankingSolutionsSection } from "@/components/home/BankingSolutionsSection";
import { ClosingSection } from "@/components/home/ClosingSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { HomeAuthRedirect } from "@/components/home/HomeAuthRedirect";

const DEMO_ANNOUNCEMENTS: readonly Announcement[] = [
  {
    id: "maintenance-window",
    title: "Scheduled maintenance: External card payments pause Sunday 2–4 AM.",
    details:
      "Internal account transfers and balance checks will continue normally during this brief upgrade window.",
    variant: "amber",
    actionLabel: "Explore services",
    actionHref: "#how-can-we-help",
  },
  {
    id: "member-update",
    title: "New savings goal tracker is coming soon to your member dashboard.",
    details:
      "You will be able to organize custom USD targets for emergencies, travel, and home milestones inside the portal.",
    variant: "teal",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface-canvas">
      <HomeAuthRedirect />
      {/* Expandable Alert Banners (scroll away) */}
      <section aria-label="Member announcements">
        {DEMO_ANNOUNCEMENTS.map((announcement) => (
          <AlertBanner key={announcement.id} announcement={announcement} />
        ))}
      </section>

      {/* Blue Utility Navigation Bar (scrolls away) */}
      <UtilityBar />

      {/* Main White Navigation Bar (sticks to top on scroll) */}
      <header className="sticky top-0 z-40">
        <MainNavBar />
      </header>

      <main>
        {/* Full-Width 650px Hero Section */}
        <HeroSection />

        {/* "How can we help today?" Quick-Links Section */}
        <QuickHelpSection />

        {/* Two-Column Member Benefits & Video Section */}
        <MemberBenefitsSection />

        {/* Featured Deals Section (765px) */}
        <FeaturedDealsSection />

        {/* Member Stories Section (830px) */}
        <MemberStoriesSection />

        {/* "We are proud to be" Section (782px) */}
        <CommunityPrideSection />

        {/* Branch Showcase Section (624px) */}
        <BranchShowcaseSection />

        {/* Helpful Articles Section (714px) */}
        <HelpfulArticlesSection />

        {/* "Get more from your membership" Section (810px) */}
        <MembershipPerksSection />

        {/* Mountain Banner Section (400px) */}
        <MountainBannerSection />

        {/* Banking Solutions 2x2 Section (1061px) */}
        <BankingSolutionsSection />

        {/* Closing Section (474px, #f0edeb) */}
        <ClosingSection />
      </main>

      {/* Site Footer */}
      <SiteFooter />

      {/* Floating Back to Top Button (45x45) */}
      <BackToTopButton />
    </div>
  );
}
