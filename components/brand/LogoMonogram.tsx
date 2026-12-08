"use client";

export type LogoMonogramProps = {
  /** Size in pixels */
  size?: number;
  /** Custom className */
  className?: string;
  /** aria-label */
  ariaLabel?: string;
};

/**
 * PARFYMER Monogram (P)
 * Geometric letter P constructed from simple shapes
 * Works from 16px (favicon) to large sizes
 */
export default function LogoMonogram({
  size = 32,
  className = "",
  ariaLabel = "PARFYMER",
}: LogoMonogramProps) {
  const strokeWidth = Math.max(2, size / 16);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      aria-label={ariaLabel}
      role="img"
    >
      {/* Circle background */}
      <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth={strokeWidth} />
      {/* Vertical stem */}
      <line x1="11" y1="8" x2="11" y2="24" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      {/* Top horizontal */}
      <line x1="11" y1="8" x2="21" y2="8" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      {/* Middle horizontal */}
      <line x1="11" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      {/* Curve from top horizontal to stem */}
      <path d="M21 8 C23 8, 24 9, 24 11 C24 13, 23 14, 21 14" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" fill="none" />
      {/* Curve from middle horizontal to stem */}
      <path d="M19 16 C21 16, 22 15, 22 13 C22 11, 21 10, 19 10" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" fill="none" />
    </svg>
  );
}

export type LogoMonogramProps = {
  /** Size in pixels */
  size?: number;
  /** Custom className */
  className?: string;
  /** aria-label */
  ariaLabel?: string;
};