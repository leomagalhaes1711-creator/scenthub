"use client";

export type LogoCircularProps = {
  /** Diameter in pixels */
  size?: number;
  /** Custom className */
  className?: string;
  /** aria-label */
  ariaLabel?: string;
};

/**
 * PARFYMER Circular Badge
 * Circular version with monogram in center and brand name in arc
 * Minimum diameter 48px
 */
export default function LogoCircular({
  size = 64,
  className = "",
  ariaLabel = "PARFYMER",
}: LogoCircularProps) {
  const radius = size / 2;
  const innerRadius = radius - 4;
  const textRadius = innerRadius - 4;
  const fontSize = Math.max(8, size / 8);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      aria-label={ariaLabel}
      role="img"
    >
      {/* Outer circle */}
      <circle cx={radius} cy={radius} r={innerRadius} stroke="currentColor" strokeWidth={2} fill="none" />
      {/* Inner circle for monogram */}
      <circle cx={radius} cy={radius} r={textRadius * 0.6} stroke="currentColor" strokeWidth={1.5} fill="none" />
      {/* Monogram P */}
      <g stroke="currentColor" strokeWidth={size / 16} strokeLinecap="round">
        <line x1={radius - 3} y1={radius - 6} x2={radius - 3} y2={radius + 6} />
        <line x1={radius - 3} y1={radius - 6} x2={radius + 5} y2={radius - 6} />
        <line x1={radius - 3} y1={radius} x2={radius + 3} y2={radius} />
        <path d={`M${radius + 5} ${radius - 6} C${radius + 7} ${radius - 6}, ${radius + 8} ${radius - 5}, ${radius + 8} ${radius - 3} C${radius + 8} ${radius - 1}, ${radius + 7} 0, ${radius + 5} 0`} fill="none" />
        <path d={`M${radius + 3} ${radius} C${radius + 5} ${radius}, ${radius + 6} ${radius - 1}, ${radius + 6} ${radius - 3} C${radius + 6} ${radius - 5}, ${radius + 5} ${radius - 6}, ${radius + 3} ${radius - 6}`} fill="none" />
      </g>
      {/* Brand text on arc - simplified for SVG */}
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', serif"
        fontSize={fontSize}
        fontWeight="300"
        letterSpacing="0.15em"
        fill="currentColor"
      >
        PARFYMER
      </text>
    </svg>
  );
}

export type LogoCircularProps = {
  /** Diameter in pixels */
  size?: number;
  /** Custom className */
  className?: string;
  /** aria-label */
  ariaLabel?: string;
};