import Image from "next/image";
import { siteConfig } from "@/lib/site";

type LogoProps = {
  className?: string;
  /** Use the reverse (cream + gold) artwork for evergreen/deep backgrounds. */
  onDark?: boolean;
  priority?: boolean;
  /**
   * "full" (default) is the KC skyline + wordmark lockup; "wordmark" is the
   * wordmark alone with the gold sun arc from the truck door, for tight spots.
   */
  variant?: "full" | "wordmark";
};

// Intrinsic sizes come from each SVG's viewBox so next/image reserves the
// right aspect ratio (no layout shift). See public/brand/ and the brand pack
// README for the full set of colourways.
const ART = {
  full: {
    light: "/brand/dc-solar-full-evergreen-gold.svg",
    dark: "/brand/dc-solar-full-reverse-cream-gold.svg",
    width: 974, // viewBox 974.40 x 395.40
    height: 395,
  },
  wordmark: {
    light: "/brand/dc-solar-wordmark-evergreen-gold-sun.svg",
    dark: "/brand/dc-solar-wordmark-reverse-cream-gold-sun.svg",
    width: 958, // viewBox 957.60 x 232.16
    height: 232,
  },
} as const;

/**
 * DC Solar KC brand mark — the Kansas City skyline wordmark in the truck-wrap
 * palette (evergreen + antique gold on light grounds, cream + gold on dark).
 * Control the displayed size with a height utility class (e.g. `h-8`); width
 * stays auto so the aspect ratio is preserved.
 */
export function Logo({ className, onDark = false, priority = false, variant = "full" }: LogoProps) {
  const art = ART[variant];
  return (
    <Image
      src={onDark ? art.dark : art.light}
      alt={`${siteConfig.name} logo`}
      width={art.width}
      height={art.height}
      priority={priority}
      unoptimized
      className={`w-auto object-contain ${className ?? ""}`}
    />
  );
}
