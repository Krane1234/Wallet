import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/assetPath";

export interface HeroSectionProps {
  imageSrc?: string;
  imageAlt?: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * Full-width 650px hero banner displayed beneath the sticky navigation bar.
 * Content is vertically and horizontally centered with a subtle scrim for legibility.
 */
export function HeroSection({
  imageSrc = assetPath("/images/hero-home.jpg"),
  imageAlt = "Warm fireplace with cozy wool socks resting on the hearth at home",
  title = "Low down payment, no PMI",
  subtitle = "Afford more home with an adjustable-rate mortgage",
  ctaLabel = "Learn more",
  ctaHref = "#how-can-we-help",
}: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative h-[260px] w-full overflow-hidden bg-brand-slate lg:h-[650px]"
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Subtle scrim for accessible contrast behind centered white text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/35 to-black/30"
      />

      {/* Centered hero content */}
      <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-4 text-center sm:px-6">
        <h1
          id="hero-heading"
          className="text-2xl font-bold tracking-tight text-white drop-shadow-md sm:text-4xl lg:text-[56px]"
        >
          {title}
        </h1>
        <p className="mt-2 text-sm font-semibold text-white drop-shadow-md sm:mt-3 sm:text-xl lg:text-[26px]">
          {subtitle}
        </p>

        <div className="mt-4 sm:mt-7">
          <Link
            href={ctaHref}
            className="inline-flex h-[46px] w-[124px] items-center justify-center rounded-lg bg-brand-orange text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-orange-hover"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
