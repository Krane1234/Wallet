import type { ReactNode } from "react";
import Link from "next/link";

interface HelpCardItem {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
}

const STROKE_COLOR = "#2D333B";

function BusinessIcon() {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[76px] w-[76px] text-brand-blue transition-colors duration-200 group-hover:text-brand-orange group-focus-visible:text-brand-orange"
      aria-hidden="true"
    >
      {/* Storefront building body */}
      <rect
        x="14"
        y="22"
        width="36"
        height="26"
        fill="#FFFFFF"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Left display window */}
      <rect
        x="19"
        y="28"
        width="14"
        height="12"
        rx="1"
        stroke={STROKE_COLOR}
        strokeWidth="2.2"
      />
      {/* Right door */}
      <rect
        x="37"
        y="28"
        width="8"
        height="20"
        stroke={STROKE_COLOR}
        strokeWidth="2.2"
      />
      {/* Awning accent fill */}
      <path
        d="M16 11H48L53 20C53 22.8 50.8 25 48 25C45.6 25 43.7 23.4 43.2 21.2C42.6 23.4 40.7 25 38.2 25C35.8 25 33.9 23.4 33.3 21.2C32.7 23.4 30.8 25 28.4 25C25.9 25 24 23.4 23.4 21.2C22.8 23.4 20.9 25 18.5 25C15.8 25 13.5 22.8 13.5 20L16 11Z"
        fill="currentColor"
        fillOpacity="0.88"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Awning stripes */}
      <path
        d="M24 11L22 22M32 11V22M40 11L42 22"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Base ground line */}
      <path
        d="M9 48H55"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PersonalIcon() {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[76px] w-[76px] text-brand-blue transition-colors duration-200 group-hover:text-brand-orange group-focus-visible:text-brand-orange"
      aria-hidden="true"
    >
      {/* Floating coin */}
      <circle
        cx="33"
        cy="11"
        r="6"
        fill="currentColor"
        stroke={STROKE_COLOR}
        strokeWidth="2.2"
      />
      {/* Piggy bank body */}
      <path
        d="M45 27C47.5 27 49 28.2 49 30.5V34C49 36.2 47.5 37.5 45 37.5H44C42.8 40.5 40.8 42.8 38.2 44.3V48C38.2 49.1 37.3 50 36.2 50H33.8C32.7 50 31.8 49.1 31.8 48V45.8C30.8 45.9 29.8 46 28.7 46C27.5 46 26.4 45.9 25.3 45.7V48C25.3 49.1 24.4 50 23.3 50H20.9C19.8 50 18.9 49.1 18.9 48V43.4C15.3 40.8 13 36.8 13 32.2C13 24.8 19.6 19.5 28.7 19.5C32.2 19.5 35.4 20.3 38 21.7L41.5 18.5C42.2 17.9 43.3 18.4 43.3 19.3V24.6C44.1 25.3 44.6 26.1 45 27Z"
        fill="#FFFFFF"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Coin slot accent */}
      <rect x="26" y="23.5" width="9" height="3" rx="1.5" fill="currentColor" />
      {/* Eye */}
      <circle cx="38.5" cy="29.5" r="1.6" fill={STROKE_COLOR} />
      {/* Tail */}
      <path
        d="M13 30C10.2 30 9 28.3 9.5 26.5C10 24.8 12.2 25 12 27"
        stroke={STROKE_COLOR}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AutoRvIcon() {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[76px] w-[76px] text-brand-blue transition-colors duration-200 group-hover:text-brand-orange group-focus-visible:text-brand-orange"
      aria-hidden="true"
    >
      {/* Trailer hitch */}
      <path
        d="M50 40H56M56 36.5V40"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Camper shell */}
      <path
        d="M13 40V30C13 21.2 20.2 14 29 14H39C45.1 14 50 18.9 50 25V40H13Z"
        fill="#FFFFFF"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Curved accent divider */}
      <path
        d="M13 31C22 31 28 24 30 14"
        stroke={STROKE_COLOR}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Side windows */}
      <rect
        x="31"
        y="21"
        width="13"
        height="9"
        rx="2"
        fill="currentColor"
        stroke={STROKE_COLOR}
        strokeWidth="2"
      />
      <path d="M37.5 21V30" stroke={STROKE_COLOR} strokeWidth="2" />
      {/* Wheel */}
      <circle
        cx="25"
        cy="40"
        r="6.5"
        fill="#FFFFFF"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
      />
      <circle cx="25" cy="40" r="2" fill={STROKE_COLOR} />
      {/* Ground line */}
      <path
        d="M8 46.5H56"
        stroke={STROKE_COLOR}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

function CreditCardIcon() {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[76px] w-[76px] text-brand-blue transition-colors duration-200 group-hover:text-brand-orange group-focus-visible:text-brand-orange"
      aria-hidden="true"
    >
      {/* Card body */}
      <rect
        x="10"
        y="13"
        width="44"
        height="30"
        rx="4"
        fill="#FFFFFF"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
      />
      {/* Top magnetic stripe */}
      <rect x="10" y="20" width="44" height="6" fill="currentColor" />
      <path
        d="M10 20H54M10 26H54"
        stroke={STROKE_COLOR}
        strokeWidth="2"
      />
      {/* Accent detail lines */}
      <path
        d="M16 33H29"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M16 38H24"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HomeLoansIcon() {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[76px] w-[76px] text-brand-blue transition-colors duration-200 group-hover:text-brand-orange group-focus-visible:text-brand-orange"
      aria-hidden="true"
    >
      {/* Chimney */}
      <rect
        x="20"
        y="13"
        width="5"
        height="10"
        fill="#FFFFFF"
        stroke={STROKE_COLOR}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* House walls */}
      <path
        d="M17 26L32 14L47 26V47H17V26Z"
        fill="#FFFFFF"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Pitched roof accent */}
      <path
        d="M12 28L32 11L52 28L48.5 31L32 17L15.5 31L12 28Z"
        fill="currentColor"
        stroke={STROKE_COLOR}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Front door accent */}
      <rect
        x="27.5"
        y="32"
        width="9"
        height="15"
        rx="1.5"
        fill="currentColor"
        stroke={STROKE_COLOR}
        strokeWidth="2"
      />
      {/* Ground line */}
      <path
        d="M11 47H53"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LoanPaymentIcon() {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[76px] w-[76px] text-brand-blue transition-colors duration-200 group-hover:text-brand-orange group-focus-visible:text-brand-orange"
      aria-hidden="true"
    >
      {/* Rolled top edge */}
      <path
        d="M18 14H45C48 14 50 16 50 19V22H14V18C14 15.8 15.8 14 18 14Z"
        fill="#FFFFFF"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Payment slip body */}
      <rect
        x="14"
        y="22"
        width="36"
        height="22"
        rx="2"
        fill="#FFFFFF"
        stroke={STROKE_COLOR}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Accent amount lines */}
      <path
        d="M20 30H33M20 36H29"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Dollar sign */}
      <text
        x="39"
        y="39"
        fill="currentColor"
        fontSize="16"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        $
      </text>
    </svg>
  );
}

const HELP_CARDS: readonly HelpCardItem[] = [
  {
    id: "business-banking",
    label: "Business Banking",
    href: "#business-banking",
    icon: <BusinessIcon />,
  },
  {
    id: "personal-banking",
    label: "Personal Banking",
    href: "#personal-banking",
    icon: <PersonalIcon />,
  },
  {
    id: "auto-rv-loans",
    label: "Auto, RV and Motor Sport Loans",
    href: "#auto-rv-loans",
    icon: <AutoRvIcon />,
  },
  {
    id: "visa-credit-cards",
    label: "Visa® Credit Cards",
    href: "#visa-credit-cards",
    icon: <CreditCardIcon />,
  },
  {
    id: "home-loans",
    label: "Home Loans",
    href: "#home-loans",
    icon: <HomeLoansIcon />,
  },
  {
    id: "make-loan-payment",
    label: "Make a loan payment",
    href: "#make-loan-payment",
    icon: <LoanPaymentIcon />,
  },
];

/**
 * Full-width "How can we help today?" quick-links strip positioned directly below the hero.
 * Uses blue accents by default and smoothly switches to orange + elevated shadow on hover/focus.
 */
export function QuickHelpSection() {
  return (
    <section
      id="how-can-we-help"
      aria-labelledby="how-can-we-help-heading"
      className="flex min-h-[391px] w-full items-center bg-[#F1EFEC] py-12"
    >
      <div className="w-full px-4 sm:pl-[90px] sm:pr-12 lg:pr-[90px]">
        <h2
          id="how-can-we-help-heading"
          className="mb-7 text-[30px] font-bold tracking-tight text-[#22252A]"
        >
          How can we help today?
        </h2>

        <div className="mx-auto grid max-w-[346px] grid-cols-2 justify-items-center gap-[10px] sm:max-w-none sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
          {HELP_CARDS.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group flex h-[166px] w-[168px] flex-col items-center justify-center rounded-2xl bg-white px-3 py-4 text-center transition-shadow duration-200 hover:shadow-md focus-visible:shadow-md sm:h-auto sm:min-h-[193px] sm:w-full sm:px-4 sm:py-6"
            >
              <span className="mb-2.5 inline-flex items-center justify-center sm:mb-4">
                {card.icon}
              </span>
              <span className="text-[13px] leading-snug font-semibold text-brand-blue transition-colors duration-200 group-hover:text-text-primary group-focus-visible:text-text-primary sm:text-[15px]">
                {card.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
