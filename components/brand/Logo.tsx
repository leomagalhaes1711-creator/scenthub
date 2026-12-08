"use client";

import Link from "next/link";

export type LogoProps = {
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
 * PARFYMER Primary Logo
 * Wordmark in Cormorant Garamond with generous tracking, PERFUMARIA tagline below
 */
export default function Logo({
  href = "/",
  size = "md",
  showTagline = true,
  className = "",
  ariaLabel = "PARFYMER - Página inicial",
}: LogoProps) {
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
    <span className={`font-display font-light ${sizeStyles[size]} tracking-[0.15em] text-black-soft`}>
      PARFYMER
    </span>
  );

  const content = (
    <div className="flex flex-col items-start gap-0.5" aria-hidden="true">
      {logoName}
      {showTagline && (
        <span className={`font-body font-normal uppercase ${taglineStyles[size]} tracking-[0.3em] text-gray-500`}>
          PERFUMARIA
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`focus-visible:ring-2 focus-visible:ring-black-soft focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-md px-2 -mx-2 ${className}`}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}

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