import { Check } from "lucide-react";

const DEFAULT_BENEFITS: readonly string[] = [
  "Competitive rates on savings and loans",
  "Personal guidance from dedicated member specialists",
  "Everyday rewards built around how you bank",
  "Modern digital tools to manage USD accounts anywhere",
];

export interface MemberBenefitsSectionProps {
  heading?: string;
  description?: string;
  listTitle?: string;
  benefits?: readonly string[];
  videoLabel?: string;
}

/**
 * Two-column 515px section showcasing Solarity CU member benefits alongside
 * a modular video card ready to accept a real video asset later.
 */
export function MemberBenefitsSection({
  heading = "Solarity CU is here to guide your goals",
  description = "You deserve everyday banking that feels straightforward, responsive, and built around your schedule. From daily accounts to major milestones, we are here to support every step.",
  listTitle = "What makes membership with Solarity CU different:",
  benefits = DEFAULT_BENEFITS,
  videoLabel = "Solarity CU Video Preview",
}: MemberBenefitsSectionProps) {
  return (
    <section
      aria-labelledby="member-benefits-heading"
      className="flex min-h-[515px] w-full items-center bg-surface-card py-12"
    >
      <div className="w-full px-4 sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Benefits Copy */}
          <div className="lg:col-span-6">
            <h2
              id="member-benefits-heading"
              className="text-[30px] leading-tight font-bold tracking-tight text-[#22252A]"
            >
              {heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed font-bold text-text-secondary">
              {description}
            </p>

            <h3 className="mt-8 text-base font-bold text-[#22252A]">
              {listTitle}
            </h3>

            <ul className="mt-5 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3EFEA] text-brand-orange"
                  >
                    <Check className="h-5 w-5" strokeWidth={2.4} />
                  </span>
                  <span className="text-base leading-snug font-bold text-text-primary">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: YouTube embed */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="relative w-full max-w-[560px] overflow-hidden rounded-xl shadow-md lg:h-[315px] lg:w-[560px]">
              <iframe
                src="https://www.youtube.com/embed/XSXAeVkVCSI"
                title={videoLabel}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full aspect-video lg:aspect-auto lg:absolute lg:inset-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
