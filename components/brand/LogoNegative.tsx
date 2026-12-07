"use client";

import Link from "next/link";

export type LogoNegativeProps = {
  /** Where the logo links to */
  href?: string;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Show the PERFUMARIA tagline */
  showTagline?: boolean;
  /** Custom className */
  className?: string;
  /** aria-label for the link */
  ariaLabel?: string;
};

/**
 * PARFYMER Negative Logo (White version)
 * For use on dark backgrounds (--color-black-soft, dark images)
 */
export default function LogoNegative({
  href = "/",
  size = "md",
  showTagline = true,
  className = "",
  ariaLabel = "PARFYMER - Página inicial",
}: LogoNegativeProps) {
  const sizeStyles = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl md:text-3xl",
  };

  const taglineStyles = {
    sm: "text-[0.5rem]",
    md: "text-[0.7rem]",
    lg: "text-[0.8rem]",
  };

  const logoName = (
    <span className={`font-display font-light ${sizeStyles[size]} tracking-[0.15em] text-white`}>
      PARFYMER
    </span>
  );

  const content = (
    <div className="flex flex-col items-start gap-0.5" aria-hidden="true">
      {logoName}
      {showTagline && (
        <span className={`font-body font-normal uppercase ${taglineStyles[size]} tracking-[0.3em] text-white/70`}>
          PERFUMARIA
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black-soft rounded ${className}`}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}