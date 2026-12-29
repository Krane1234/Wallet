import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";

export interface MountainBannerSectionProps {
  imageSrc?: string;
  imageAlt?: string;
  heading?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  children?: ReactNode;
}

/**
 * Full-width 400px banner section featuring a mountain landscape background
 * with a deep semi-transparent #4b443d overlay, centered copy, and a CTA button.
 */
export function MountainBannerSection({
  imageSrc = assetPath("/images/mountain-vista.jpg"),
  imageAlt = "Scenic mountain ridge with evergreen trees and a snow-capped peak in the distance",
  heading = "Join Solarity today",
  description = "Joining is easy and we're here to help! When you become a member, you unlock savings on a vast range of products and services that make doing your banking faster, easier and better.",
  ctaLabel = "I want to join!",
  ctaHref = "#join",
  children,
}: MountainBannerSectionProps) {
  return (
    <section
      id="mountain-banner"
      aria-labelledby="mountain-banner-heading"
      className="relative flex h-[400px] w-full items-center justify-center overflow-hidden bg-brand-slate"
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

      <div className="relative z-10 w-full px-4 text-center sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        <h2
          id="mountain-banner-heading"
          className="text-[30px] font-bold tracking-tight text-white"
        >
          {heading}
        </h2>

        <p className="mx-auto mt-4 max-w-5xl text-base leading-relaxed font-bold text-white/95">
          {description}
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href={ctaHref}
            className="inline-flex h-[46px] min-w-[146px] items-center justify-center rounded-lg bg-brand-orange px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-orange-hover"
          >
            {ctaLabel}
          </Link>
        </div>

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
