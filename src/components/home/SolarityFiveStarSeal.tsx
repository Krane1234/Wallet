/**
 * Original 5-star financial strength SVG seal for Solarity Credit Union.
 * Used in slot 5 of the CommunityPrideSection awards grid.
 */
export function SolarityFiveStarSeal() {
  return (
    <svg
      viewBox="0 0 220 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Solarity Credit Union 5-Star Financial Strength 2026 seal"
      className="h-full w-full"
    >
      <defs>
        <path
          id="solarity-seal-top-arc"
          d="M 38 88 A 72 72 0 1 1 182 88"
        />
        <linearGradient id="solarity-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5B942" />
          <stop offset="50%" stopColor="#D9901A" />
          <stop offset="100%" stopColor="#F5B942" />
        </linearGradient>
      </defs>

      {/* Outer circular ring */}
      <circle
        cx="110"
        cy="88"
        r="82"
        fill="#FFFFFF"
        stroke="url(#solarity-gold)"
        strokeWidth="4"
      />
      <circle cx="110" cy="88" r="78" stroke="#1E242B" strokeWidth="14" />
      <circle cx="110" cy="88" r="64" fill="#FFFFFF" />

      {/* Curved brand name */}
      <text
        fill="#F5C34B"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="0.8"
      >
        <textPath
          href="#solarity-seal-top-arc"
          startOffset="50%"
          textAnchor="middle"
        >
          SOLARITY CREDIT UNION
        </textPath>
      </text>

      {/* Pillar crest emblem */}
      <g fill="url(#solarity-gold)">
        <polygon points="110,33 136,47 84,47" />
        <rect x="86" y="49" width="48" height="3.5" rx="1" />
        <rect x="91" y="54" width="6" height="22" rx="1" />
        <rect x="101" y="54" width="6" height="22" rx="1" />
        <rect x="113" y="54" width="6" height="22" rx="1" />
        <rect x="123" y="54" width="6" height="22" rx="1" />
        <rect x="84" y="77" width="52" height="4" rx="1" />
      </g>

      {/* Center text */}
      <text
        x="110"
        y="96"
        textAnchor="middle"
        fill="#1E242B"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="0.4"
      >
        5-STAR STRENGTH
      </text>
      <text
        x="110"
        y="108"
        textAnchor="middle"
        fill="#475569"
        fontSize="8.5"
        fontWeight="600"
      >
        MEMBER TRUST AWARD
      </text>

      {/* Bottom dark banner with 5 gold stars */}
      <path d="M 42 114 H 178 A 72 72 0 0 1 154 146 H 66 A 72 72 0 0 1 42 114 Z" fill="#1E242B" />
      {[68, 89, 110, 131, 152].map((cx) => (
        <polygon
          key={cx}
          points={`${cx},119 ${cx + 2.4},126 ${cx + 9.5},126 ${cx + 3.8},130.5 ${cx + 6},137.5 ${cx},133 ${cx - 6},137.5 ${cx - 3.8},130.5 ${cx - 9.5},126 ${cx - 2.4},126`}
          fill="url(#solarity-gold)"
        />
      ))}

      {/* Bottom arc year label */}
      <text
        x="110"
        y="160"
        textAnchor="middle"
        fill="#F5C34B"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="0.8"
      >
        2026
      </text>
    </svg>
  );
}
