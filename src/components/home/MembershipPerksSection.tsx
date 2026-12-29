import type { ReactNode } from "react";
import Image from "next/image";
import { MembershipPerkCard } from "./MembershipPerkCard";
import type { MembershipPerkItem } from "./MembershipPerkCard";
import { assetPath } from "@/lib/assetPath";

const DEFAULT_PERKS: readonly MembershipPerkItem[] = [
  {
    id: "bonus-savings",
    title: "Bonus Savings",
    description:
      "Get rewarded for using your debit card and earn a great rate with no monthly service fees.",
    ctaLabel: "Here's how it works",
    href: "#perk-bonus-savings",
    imageSrc: assetPath("/images/perks/perk-1.jpg"),
    imageAlt: "Smiling member holding a pink piggy bank",
    placeholderBgClass: "bg-gradient-to-br from-[#3f4650] via-[#2c333b] to-[#1e2329]",
  },
  {
    id: "digital-banking-tools",
    title: "Digital Banking Tools",
    description:
      "Manage USD accounts, schedule transfers, and track spending goals from anywhere with ease.",
    ctaLabel: "Explore features",
    href: "#perk-digital-banking",
    imageSrc: assetPath("/images/perks/perk-2.jpg"),
    imageAlt: "SUV with rooftop cargo box parked on a scenic mountain road",
    placeholderBgClass: "bg-gradient-to-br from-[#005a8d] via-[#1c4b68] to-[#162836]",
  },
  {
    id: "member-perks-guidance",
    title: "Member Perks & Guidance",
    description:
      "Enjoy surcharge-free ATM access nationwide and personalized support for every financial milestone.",
    ctaLabel: "View member perks",
    href: "#perk-member-guidance",
    imageSrc: assetPath("/images/perks/perk-3.jpg"),
    imageAlt: "Two children playing in a sunny backyard water sprinkler",
    placeholderBgClass: "bg-gradient-to-br from-[#006b60] via-[#1a4946] to-[#18292b]",
  },
];

export interface MembershipPerksSectionProps {
  heading?: string;
  imageSrc?: string;
  perks?: readonly MembershipPerkItem[];
  children?: ReactNode;
}

/**
 * Full-width 810px section showcasing 3 membership perk photo-overlay cards
 * (436x500px each, 15px gap) over a curved decorative background image.
 */
export function MembershipPerksSection({
  heading = "Get more from your membership",
  imageSrc = assetPath("/images/membership-bg.png"),
  perks = DEFAULT_PERKS,
  children,
}: MembershipPerksSectionProps) {
  return (
    <section
      id="membership-perks"
      aria-labelledby="membership-perks-heading"
      className="relative min-h-[810px] w-full overflow-hidden bg-white pt-16 pb-16 sm:pt-20"
    >
      <Image
        src={imageSrc}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />

      <div className="relative z-10 w-full px-4 sm:px-6">
        <h2
          id="membership-perks-heading"
          className="text-center text-[30px] font-bold tracking-tight text-[#22252A]"
        >
          {heading}
        </h2>

        <div className="mx-auto mt-12 flex flex-wrap justify-center gap-[15px]">
          {perks.map((perk) => (
            <MembershipPerkCard key={perk.id} perk={perk} />
          ))}
        </div>

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
