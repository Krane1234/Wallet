import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { MembershipBenefitsIcons } from "./MembershipBenefitsIcons";
import { assetPath } from "@/lib/assetPath";

export interface BranchShowcaseSectionProps {
  imageSrc?: string;
  imageAlt?: string;
  heading?: string;
  subtext?: string;
  ctaLabel?: string;
  ctaHref?: string;
  children?: ReactNode;
}

/**
 * Full-width 624px section using a branch lobby photograph with a semi-transparent
 * #4b443d overlay, centered header and subtext, 3 benefit icons, and a CTA button.
 */
export function BranchShowcaseSection({
  imageSrc = assetPath("/images/branch-lobby.jpg"),
  imageAlt = "Modern credit union branch interior with orange transaction kiosks and welcome desk",
  heading = "Becoming a member is easy",
  subtext = "If you live, work, worship or attend school in Washington, simply open a savings account, deposit $5 and voila! You're now entitled to great benefits including:",
  ctaLabel = "Join Solarity today",
  ctaHref = "#join",
  children,
}: BranchShowcaseSectionProps) {
  return (
    <section
      id="branch-showcase"
      aria-labelledby="branch-showcase-heading"
      className="relative flex min-h-[624px] w-full flex-col overflow-hidden bg-brand-slate pt-16 pb-16 sm:h-[624px] sm:pt-20"
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Semi-transparent warm charcoal overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#4b443d]/85"
      />

      <div className="relative z-10 w-full px-4 sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        <h2
          id="branch-showcase-heading"
          className="text-center text-[30px] font-bold tracking-tight text-white"
        >
          {heading}
        </h2>

        <p className="mx-auto mt-3 max-w-4xl text-center text-base leading-relaxed font-bold text-white/95">
          {subtext}
        </p>

        <MembershipBenefitsIcons />

        {children && <div className="mt-10">{children}</div>}

        <div className="mt-10 flex justify-center">
          <Link
            href={ctaHref}
            className="inline-flex h-[46px] w-[176px] items-center justify-center rounded-lg bg-brand-orange text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-orange-hover"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
