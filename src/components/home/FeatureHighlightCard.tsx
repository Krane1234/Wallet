import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

export interface FeatureHighlightItem {
  id: string;
  title: string;
  descriptionBeforeLink: string;
  linkText: string;
  linkHref: string;
  descriptionAfterLink: string;
  imageSrc?: string;
  imageAlt: string;
  placeholderBgClass: string;
  customMedia?: ReactNode;
}

export interface FeatureHighlightCardProps {
  item: FeatureHighlightItem;
}

/**
 * Editorial feature card with a 525x225 rounded image on top and borderless
 * heading + inline-linked paragraph underneath. Stays stationary on hover.
 */
export function FeatureHighlightCard({ item }: FeatureHighlightCardProps) {
  return (
    <article className="w-full max-w-[525px] sm:w-[525px]">
      {/* Image card: 525x225 */}
      <div className="relative h-[225px] w-full overflow-hidden rounded-2xl bg-slate-200">
        {item.customMedia ? (
          item.customMedia
        ) : item.imageSrc ? (
          <Image
            src={item.imageSrc}
            alt={item.imageAlt}
            fill
            sizes="525px"
            className="object-cover object-center"
          />
        ) : (
          <div
            role="img"
            aria-label={item.imageAlt}
            className={`flex h-full w-full items-center justify-center ${item.placeholderBgClass}`}
          >
            <span className="rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-text-primary backdrop-blur-xs">
              Feature Image (525 &times; 225)
            </span>
          </div>
        )}
      </div>

      {/* Text area (28px top margin + 177px min height = 205px; +100px row gap = 305px image-to-image) */}
      <div className="mt-7 min-h-[177px]">
        <h3 className="text-[28px] leading-tight font-bold tracking-tight text-[#22252A]">
          {item.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed font-bold text-[#374151]">
          {item.descriptionBeforeLink}
          <Link
            href={item.linkHref}
            className="font-medium text-brand-blue underline-offset-4 hover:underline"
          >
            {item.linkText}
          </Link>
          {item.descriptionAfterLink}
        </p>
      </div>
    </article>
  );
}
