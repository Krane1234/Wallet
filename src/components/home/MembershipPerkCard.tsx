import Image from "next/image";
import Link from "next/link";

export interface MembershipPerkItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  imageSrc?: string;
  imageAlt: string;
  placeholderBgClass: string;
}

export interface MembershipPerkCardProps {
  perk: MembershipPerkItem;
}

/**
 * Photo-overlay perk card (436x500px) displayed inside MembershipPerksSection.
 * Stays stationary on hover with a subtle button fill transition.
 */
export function MembershipPerkCard({ perk }: MembershipPerkCardProps) {
  return (
    <article className="relative flex h-[500px] w-full max-w-[436px] shrink-0 flex-col justify-center overflow-hidden rounded-2xl bg-brand-slate shadow-md sm:w-[436px]">
      {perk.imageSrc ? (
        <Image
          src={perk.imageSrc}
          alt={perk.imageAlt}
          fill
          sizes="436px"
          className="object-cover object-center"
        />
      ) : (
        <div
          role="img"
          aria-label={perk.imageAlt}
          className={`absolute inset-0 ${perk.placeholderBgClass}`}
        />
      )}

      {/* Contrast gradient scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/20"
      />

      {/* Foreground content */}
      <div className="relative z-10 px-9 pt-16 text-left text-white">
        <h3 className="text-[30px] leading-tight font-bold tracking-tight text-white sm:text-[32px]">
          {perk.title}
        </h3>
        <p className="mt-5 max-w-[340px] text-base leading-relaxed font-bold text-white/95">
          {perk.description}
        </p>
        <Link
          href={perk.href}
          className="mt-7 inline-flex h-[46px] w-fit items-center justify-center rounded-lg border border-brand-orange/90 bg-black/15 px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-orange"
        >
          {perk.ctaLabel}
        </Link>
      </div>
    </article>
  );
}
