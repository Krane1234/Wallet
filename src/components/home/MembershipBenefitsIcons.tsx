import type { ReactNode } from "react";

interface BenefitIconItem {
  id: string;
  label: string;
  icon: ReactNode;
}

const ICON_CLASSES =
  "h-[116px] w-[116px] text-brand-blue transition-colors duration-200 group-hover:text-brand-orange group-focus-visible:text-brand-orange";

function OnlineOpeningIcon() {
  return (
    <svg
      viewBox="0 0 104 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={ICON_CLASSES}
    >
      {/* Document outline */}
      <rect
        x="22"
        y="8"
        width="54"
        height="74"
        rx="4"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* House icon accent */}
      <path
        d="M39 27L49 18L59 27M42 26V35H56V26"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Form lines accent */}
      <path
        d="M34 45H57M34 54H53M34 63H48"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Angled pencil with backing mask to break document line cleanly */}
      <path
        d="M57 69L77 49L85 57L65 77L54 80L57 69Z"
        fill="#4b443d"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M72 54L80 62"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M58 75L54 80L59 79"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DigitalBankingIcon() {
  return (
    <svg
      viewBox="0 0 104 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={ICON_CLASSES}
    >
      {/* Desktop monitor */}
      <rect
        x="12"
        y="12"
        width="68"
        height="48"
        rx="4"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Monitor bottom accent bar */}
      <path
        d="M17 50H60"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Monitor stand */}
      <path
        d="M46 60V72M31 72H56"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Overlapping smartphone */}
      <rect
        x="61"
        y="34"
        width="30"
        height="48"
        rx="4"
        fill="#4b443d"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M62 42H90M62 72H90" stroke="#FFFFFF" strokeWidth="2.2" />
      {/* Phone home-bar accent */}
      <path
        d="M72 77H80"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SurchargeFreeAtmIcon() {
  return (
    <svg
      viewBox="0 0 104 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={ICON_CLASSES}
    >
      {/* Tilted contactless card */}
      <g transform="rotate(-22 54 36)">
        <rect
          x="28"
          y="14"
          width="54"
          height="34"
          rx="4"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Chip accent */}
        <rect
          x="36"
          y="23"
          width="11"
          height="9"
          rx="1.5"
          fill="currentColor"
        />
        {/* Contactless wave arcs */}
        <path
          d="M52 24C54 26 54 29 52 31M56 22C59.5 25.2 59.5 30 56 33M60 20C64.5 24.5 64.5 30.8 60 35"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Dashed card bar accent */}
        <path
          d="M36 40H48M53 40H65M70 40H74"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>

      {/* Hand holding card */}
      <path
        d="M27 52C26 45 30 41 34 45L41 53C44 50 49 52 46 57L38 68L25 60C22 58 23 54 27 52Z"
        fill="#4b443d"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sleeve cuff */}
      <path
        d="M21 63L35 72L28 82L14 73L21 63Z"
        fill="#4b443d"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M24 68L31 73"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const BENEFIT_ITEMS: readonly BenefitIconItem[] = [
  {
    id: "online-opening",
    label: "Easy online account opening",
    icon: <OnlineOpeningIcon />,
  },
  {
    id: "digital-banking",
    label: "Simple, secure digital banking",
    icon: <DigitalBankingIcon />,
  },
  {
    id: "surcharge-free-atms",
    label: "Over 30,000 surcharge-free ATMs nationwide",
    icon: <SurchargeFreeAtmIcon />,
  },
];

/**
 * Three-column row of 116x116 white-outlined membership benefit icons.
 * Accent colors start in Brand Blue and smoothly transition to Brand Orange on hover.
 */
export function MembershipBenefitsIcons() {
  return (
    <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
      {BENEFIT_ITEMS.map((item) => (
        <div
          key={item.id}
          className="group flex cursor-pointer flex-col items-center text-center"
        >
          <span className="inline-flex items-center justify-center">
            {item.icon}
          </span>
          <p className="mt-5 max-w-[260px] text-[17px] leading-snug font-bold text-white">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
