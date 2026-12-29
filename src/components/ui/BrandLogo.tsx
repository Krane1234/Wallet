import Image from "next/image";
import { assetPath } from "@/lib/assetPath";

interface BrandLogoProps {
  variant?: "default" | "light";
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  className?: string;
}

const SIZES = {
  sm: { w: 100, h: 26 },
  md: { w: 154, h: 40 },
  lg: { w: 192, h: 50 },
} as const;

/**
 * Solarity CU wordmark — renders the official logo image.
 * variant="light" inverts to white for dark backgrounds (dashboard nav).
 */
export function BrandLogo({
  variant = "default",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const { w, h } = SIZES[size];
  const isLight = variant === "light";

  return (
    <span
      className={`inline-flex items-center select-none ${className}`.trim()}
      aria-label="Solarity Credit Union"
    >
      <Image
        src={assetPath("/images/solarity-logo.png")}
        alt="Solarity Credit Union"
        width={w}
        height={h}
        className={isLight ? "brightness-0 invert" : ""}
        priority
      />
    </span>
  );
}
