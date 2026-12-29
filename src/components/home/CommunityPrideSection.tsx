import type { ReactNode } from "react";
import Image from "next/image";
import { SolarityFiveStarSeal } from "./SolarityFiveStarSeal";
import { assetPath } from "@/lib/assetPath";

interface AwardBadge {
  id: string;
  src?: string;
  alt: string;
  caption: string;
  custom?: ReactNode;
}

const DEFAULT_AWARDS: readonly AwardBadge[] = [
  {
    id: "award-1",
    src: assetPath("/images/awards/award-1.png"),
    alt: "Readers' Choice Awards 2026 Winner badge",
    caption: "Voted best credit union",
  },
  {
    id: "award-6",
    src: assetPath("/images/awards/award-6.png"),
    alt: "Readers' Choice Awards 2026 Winner badge",
    caption: "Voted best financial advisor/planner",
  },
  {
    id: "award-7",
    src: assetPath("/images/awards/award-7.png"),
    alt: "Readers' Choice Awards 2026 Winner badge",
    caption: "Voted best home loan lender",
  },
  {
    id: "award-8",
    src: assetPath("/images/awards/award-8.png"),
    alt: "Readers' Choice Awards 2026 Winner badge",
    caption: "Voted best auto loan provider",
  },
  {
    id: "award-3",
    src: assetPath("/images/awards/award-3.png"),
    alt: "Best of Business Times 2026 ribbon badge",
    caption: "Voted best credit union",
  },
  {
    id: "award-2",
    src: assetPath("/images/awards/award-2.png"),
    alt: "Best of Business Times 2026 ribbon badge",
    caption: "Voted best mortgage company",
  },
  {
    id: "award-4",
    src: assetPath("/images/awards/award-4.png"),
    alt: "Top 500 laurel wreath award badge",
    caption:
      "Named one of America's top 500 regional banks & credit unions by Newsweek",
  },
  {
    id: "award-5",
    alt: "Solarity Credit Union 5-Star Financial Strength 2026 seal",
    caption:
      "Recognized for financial strength and stability (31 years in a row)",
    custom: <SolarityFiveStarSeal />,
  },
];

export interface CommunityPrideSectionProps {
  heading?: string;
  awards?: readonly AwardBadge[];
  children?: ReactNode;
}

/**
 * Full-width 782px warm off-white section highlighting Solarity CU's awards and recognition
 * in a centered 4x2 grid (221x176px slots with centered captions, 117px column gap, 105px row gap).
 */
export function CommunityPrideSection({
  heading = "We are proud to be",
  awards = DEFAULT_AWARDS,
  children,
}: CommunityPrideSectionProps) {
  return (
    <section
      id="community-pride"
      aria-labelledby="community-pride-heading"
      className="min-h-[782px] w-full bg-[#F1EFEC] pt-16 pb-16 sm:pt-20"
    >
      <div className="w-full px-4 sm:px-6">
        <h2
          id="community-pride-heading"
          className="text-center text-[30px] font-bold tracking-tight text-[#22252A]"
        >
          {heading}
        </h2>

        <div className="mx-auto mt-14 grid max-w-[1235px] grid-cols-1 items-start justify-items-center gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-[117px] xl:gap-y-[105px]">
          {awards.map((award) => (
            <figure
              key={award.id}
              className="flex w-[221px] flex-col items-center text-center"
            >
              <div className="relative flex h-[176px] w-[221px] items-center justify-center">
                {award.custom ? (
                  award.custom
                ) : (
                  award.src && (
                    <Image
                      src={award.src}
                      alt={award.alt}
                      fill
                      sizes="221px"
                      className="object-contain"
                    />
                  )
                )}
              </div>
              <figcaption className="mt-4 text-center text-[15px] leading-snug font-medium text-[#22252A]">
                {award.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
