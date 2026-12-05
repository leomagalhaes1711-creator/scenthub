/**
 * Shelf Configuration
 *
 * Configure the interactive perfume shelf appearance here.
 * Add your shelf background image to public/images/ and update the path below.
 */

export const shelfConfig = {
  /** Background image for the shelf (place in public/images/) */
  backgroundImage: "/images/shelf-background.jpg",

  /** Fallback: use a wood texture pattern if no image */
  useWoodTexture: true,

  /** Shelf dimensions */
  shelfHeight: 420,
  bottleHeight: 300,

  /** Bottle positioning (percentage from left) */
  // Custom positions for each bottle (optional - will auto-distribute if not provided)
  // customPositions: [15, 30, 45, 60, 75, 85],

  /** Visual options */
  showShelfSupports: true,
  showBottleLabels: true,
  bottleLabelMaxWidth: 160,

  /** Animation settings */
  hoverScale: 1.05,
  hoverLift: -16, // pixels
  transitionDuration: 300,

  /** Card positioning */
  cardWidth: 320,
  cardGap: 20, // gap between bottle and card
};

/**
 * Helper to get the shelf background image URL
 * Returns null if no image configured, triggering the fallback gradient
 */
export function getShelfBackgroundImage(): string | null {
  if (!shelfConfig.backgroundImage) return null;
  return shelfConfig.backgroundImage;
}

/**
 * Default bottle positions for different counts
 * Generates evenly distributed positions
 */
export function generateBottlePositions(count: number): number[] {
  return Array.from({ length: count }, (_, i) =>
    ((i + 1) / (count + 1)) * 100
  );
}