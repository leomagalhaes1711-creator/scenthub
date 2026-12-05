"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { useId, useEffect, useState } from "react";
import { CATEGORY_COLORS } from "@/lib/liquid";
import type { NoteCategory } from "@/types/note";
import type { Perfume } from "@/types/perfume";

interface RecordVinylProps extends Omit<HTMLMotionProps<"div">, "children" | "onClick" | "onKeyDown"> {
  perfume: Perfume;
  /** Record diameter in pixels */
  size?: number;
  /** Whether this record is currently focused (for roving tabindex) */
  isFocused?: boolean;
  /** Whether this record is currently hovered */
  isHovered?: boolean;
  /** Whether this record is expanded (showing details) */
  isExpanded?: boolean;
  /** Click handler to toggle expansion */
  onToggleExpand?: () => void;
  /** Close handler for expanded state */
  onClose?: () => void;
  /** Index for stagger animation */
  index?: number;
  /** Preferred position for hover card */
  cardPosition?: "right" | "left" | "top" | "bottom";
}

/**
 * Individual vinyl record component
 * - SVG-based vinyl record with grooves
 * - Center label area (perfume name, brand, rating)
 * - Liquid color as vinyl base with subtle gradient
 * - Hover: lift + slow rotation (3D transform)
 * - Tap/click: expand to show details
 * - Focus ring: stone-beige, accessible
 */
export default function RecordVinyl({
  perfume,
  size = 280,
  isFocused = false,
  isHovered = false,
  isExpanded = false,
  onToggleExpand,
  onClose,
  index = 0,
  cardPosition = "right",
  className = "",
  style: userStyle,
}: RecordVinylProps) {
  const uid = useId().replace(/:/g, "");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Track reduced motion preference
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(query.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);

  const liquidCategory = perfume.liquidCategory;
  const categoryColor = liquidCategory ? CATEGORY_COLORS[liquidCategory as NoteCategory] : "#b9bcc2";
  const vinylBaseColor = categoryColor;
  const labelColor = "#fafafa";
  const grooveColor = "rgba(0,0,0,0.08)";
  const labelTextColor = "#242321";
  const labelTextMuted = "#5a5650";

  // Calculate dimensions
  const radius = size / 2;
  const labelRadius = radius * 0.28;
  const holeRadius = radius * 0.06;
  const grooveStart = radius * 0.32;
  const grooveEnd = radius * 0.92;
  const grooveCount = Math.floor((grooveEnd - grooveStart) / (size * 0.008));
  const labelFontSize = Math.max(10, size * 0.032);
  const brandFontSize = Math.max(9, size * 0.026);
  const ratingFontSize = Math.max(8, size * 0.022);

  // Generate groove paths
  const grooves = Array.from({ length: grooveCount }, (_, i) => {
    const r = grooveStart + i * (grooveEnd - grooveStart) / grooveCount;
    return (
      <circle
        key={`groove-${i}`}
        cx={radius}
        cy={radius}
        r={r}
        fill="none"
        stroke={grooveColor}
        strokeWidth={size * 0.0025}
        opacity={0.6}
      />
    );
  });

  // Generate subtle radial gradient stops for vinyl depth
  const gradientId = `vinyl-gradient-${uid}`;
  const gradientStops = [
    { offset: "0%", stopColor: vinylBaseColor, stopOpacity: 1 },
    { offset: "35%", stopColor: vinylBaseColor, stopOpacity: 0.95 },
    { offset: "70%", stopColor: vinylBaseColor, stopOpacity: 0.85 },
    { offset: "100%", stopColor: vinylBaseColor, stopOpacity: 0.75 },
  ];

  const labelGradientId = `label-gradient-${uid}`;
  const labelGradientStops = [
    { offset: "0%", stopColor: labelColor, stopOpacity: 1 },
    { offset: "100%", stopColor: "#f0efe8", stopOpacity: 1 },
  ];

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleExpand?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      onToggleExpand?.();
    }
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose?.();
    }
  };

  const focusRingStyle = {
    boxShadow: `0 0 0 3px rgba(184, 170, 152, 0.5), 0 0 0 6px rgba(36, 35, 33, 0.15)`,
    outline: "none",
  };

  const vinylTransform = isHovered && !prefersReducedMotion
    ? "translateY(-8px) rotateX(5deg) rotateY(-3deg)"
    : isHovered && prefersReducedMotion
    ? "translateY(-4px)"
    : "none";

  return (
    <motion.div
      className={`record-vinyl relative inline-block ${className}`}
      style={{
        width: size,
        height: size,
        ...(isFocused ? focusRingStyle : {}),
        transform: vinylTransform,
        transition: prefersReducedMotion
          ? "none"
          : "transform 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 200ms ease-out",
        ...userStyle,
      }}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        damping: 22,
        stiffness: 180,
        delay: Math.min(index * 0.05, 1),
      }}
      whileHover={!prefersReducedMotion ? { scale: 1.02 } : undefined}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${perfume.name} por ${perfume.brand}${isExpanded ? ", expandido" : ", clique para ver detalhes"}`}
      aria-expanded={isExpanded}
      aria-pressed={isExpanded}
    >
      {/* Vinyl SVG */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        style={{ display: "block" }}
      >
        <defs>
          {/* Vinyl base gradient */}
          <radialGradient id={gradientId} cx="50%" cy="50%" r="50%">
            {gradientStops.map((stop, i) => (
              <stop
                key={`stop-${i}`}
                offset={stop.offset}
                stopColor={stop.stopColor}
                stopOpacity={stop.stopOpacity}
              />
            ))}
          </radialGradient>

          {/* Label gradient */}
          <radialGradient id={labelGradientId} cx="50%" cy="50%" r="50%">
            {labelGradientStops.map((stop, i) => (
              <stop
                key={`label-stop-${i}`}
                offset={stop.offset}
                stopColor={stop.stopColor}
                stopOpacity={stop.stopOpacity}
              />
            ))}
          </radialGradient>

          {/* Vinyl texture pattern */}
          <pattern id={`vinyl-texture-${uid}`} x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="rgba(0,0,0,0.02)" />
            <circle cx="0" cy="0" r="0.5" fill="rgba(0,0,0,0.015)" />
            <circle cx="4" cy="4" r="0.5" fill="rgba(0,0,0,0.015)" />
          </pattern>

          {/* Drop shadow filter for lift effect */}
          <filter id={`vinyl-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy={isHovered ? 12 : 4}
              stdDeviation={isHovered ? 16 : 8}
              floodColor="#242321"
              floodOpacity={isHovered ? 0.12 : 0.05}
            />
          </filter>

          {/* Inner shadow for label depth */}
          <filter id={`label-inner-shadow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
            <feOffset dx="0" dy="2" />
            <feGaussianBlur stdDeviation="2" result="offset-blur" />
            <feComposite in="SourceGraphic" in2="offset-blur" operator="over" />
          </filter>
        </defs>

        {/* Vinyl base disc */}
        <circle
          cx={radius}
          cy={radius}
          r={grooveEnd + size * 0.02}
          fill={`url(#${gradientId})`}
          filter={`url(#vinyl-shadow-${uid})`}
        />

        {/* Subtle vinyl texture overlay */}
        <circle
          cx={radius}
          cy={radius}
          r={grooveEnd + size * 0.02}
          fill={`url(#vinyl-texture-${uid})`}
          opacity={0.5}
        />

        {/* Grooves */}
        <g opacity={0.7}>{grooves}</g>

        {/* Outer rim highlight */}
        <circle
          cx={radius}
          cy={radius}
          r={grooveEnd + size * 0.015}
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth={size * 0.003}
        />

        {/* Outer rim shadow */}
        <circle
          cx={radius}
          cy={radius}
          r={grooveEnd + size * 0.005}
          fill="none"
          stroke="rgba(0,0,0,0.08)"
          strokeWidth={size * 0.002}
        />

        {/* Center label background */}
        <circle
          cx={radius}
          cy={radius}
          r={labelRadius}
          fill={`url(#${labelGradientId})`}
          filter={`url(#label-inner-shadow-${uid})`}
        />

        {/* Label border */}
        <circle
          cx={radius}
          cy={radius}
          r={labelRadius}
          fill="none"
          stroke="rgba(0,0,0,0.06)"
          strokeWidth={size * 0.003}
        />

        {/* Center hole */}
        <circle
          cx={radius}
          cy={radius}
          r={holeRadius}
          fill="#1a1a18"
        />

        {/* Center hole highlight */}
        <circle
          cx={radius - size * 0.008}
          cy={radius - size * 0.008}
          r={holeRadius * 0.5}
          fill="rgba(255,255,255,0.15)"
        />

        {/* Label text content */}
        <g
          font-family="'Cormorant Garamond', serif"
          text-anchor="middle"
          dominant-baseline="middle"
          fill={labelTextColor}
        >
          {/* Perfume name - use Playfair Display for better numerals */}
          <text
            x={radius}
            y={radius - size * 0.035}
            fontSize={labelFontSize}
            fontWeight="600"
            letterSpacing="0.02em"
            fontFamily="'Playfair Display', serif"
            style={{ maxWidth: labelRadius * 1.8 }}
          >
            {perfume.name.length > 18 ? perfume.name.slice(0, 16) + "…" : perfume.name}
          </text>

          {/* Brand */}
          <text
            x={radius}
            y={radius + size * 0.015}
            fontSize={brandFontSize}
            fontWeight="400"
            fill={labelTextMuted}
            fontFamily="'Helvetica Neue', sans-serif"
            letterSpacing="0.05em"
            style={{ maxWidth: labelRadius * 1.6, textTransform: "uppercase" } as React.CSSProperties}
          >
            {perfume.brand.length > 16 ? perfume.brand.slice(0, 14) + "…" : perfume.brand}
          </text>

          {/* Rating */}
          {perfume.ratingCount > 0 && (
            <g transform={`translate(${radius}, ${radius + size * 0.065})`}>
              <circle
                r={size * 0.045}
                fill="rgba(36, 35, 33, 0.08)"
              />
              <text
                y={size * 0.002}
                fontSize={ratingFontSize}
                fontWeight="600"
                fill={labelTextColor}
                fontFamily="'Helvetica Neue', sans-serif"
              >
                {perfume.ratingAverage.toFixed(1)}
              </text>
            </g>
          )}
        </g>

        {/* Category color indicator ring */}
        <circle
          cx={radius}
          cy={radius}
          r={labelRadius + size * 0.025}
          fill="none"
          stroke={categoryColor}
          strokeWidth={size * 0.006}
          strokeDasharray={`${size * 0.04} ${size * 0.08}`}
          opacity={0.6}
        />
      </svg>

      {/* Expanded state overlay - handled by parent via PerfumeHoverCard pattern */}
      {isExpanded && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6"
          style={{
            background: "rgba(255,255,255,0.98)",
            borderRadius: "50%",
            backdropFilter: "blur(8px)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose?.();
            }}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-gray-400 hover:text-black hover:bg-white transition-colors shadow-sm border border-gray-200"
            aria-label="Fechar detalhes"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="text-center max-w-[200px]">
            <p className="font-display-alt text-lg font-semibold text-black leading-tight mb-1 tabular-nums">
              {perfume.name}
            </p>
            <p className="text-small text-gray-500 mb-4">{perfume.brand}</p>

            {/* Olfactory Notes */}
            {perfume.notes && (
              <div className="space-y-3 text-left animate-fade-in">
                {perfume.notes.top.length > 0 && (
                  <div>
                    <span className="text-caption text-gray-400 block mb-1">Topo</span>
                    <div className="flex flex-wrap gap-1">
                      {perfume.notes.top.map((note, idx) => (
                        <span
                          key={`${note}-${idx}`}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200"
                        >
                          <span className="h-1 w-1 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[note] }} />
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {perfume.notes.heart.length > 0 && (
                  <div>
                    <span className="text-caption text-gray-400 block mb-1">Coração</span>
                    <div className="flex flex-wrap gap-1">
                      {perfume.notes.heart.map((note, idx) => (
                        <span
                          key={`${note}-${idx}`}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200"
                        >
                          <span className="h-1 w-1 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[note] }} />
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {perfume.notes.base.length > 0 && (
                  <div>
                    <span className="text-caption text-gray-400 block mb-1">Base</span>
                    <div className="flex flex-wrap gap-1">
                      {perfume.notes.base.map((note, idx) => (
                        <span
                          key={`${note}-${idx}`}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200"
                        >
                          <span className="h-1 w-1 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[note] }} />
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <a
              href={`/perfumes/${perfume.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onClose?.();
              }}
              className="mt-4 inline-block w-full btn-primary"
            >
              Ver detalhes
            </a>
          </div>
        </div>
      )}

      {/* Focus ring - separate element for better control */}
      {isFocused && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            borderRadius: "50%",
            boxShadow: "0 0 0 3px #B8AA98, 0 0 0 6px rgba(36, 35, 33, 0.15)",
            transition: "box-shadow 150ms ease-out",
          }}
          aria-hidden="true"
        />
      )}

      {/* Hover/focus announcement for screen readers */}
      {isFocused && (
        <span className="visually-hidden" aria-live="polite">
          {perfume.name}, foco recebido
        </span>
      )}
    </motion.div>
  );
}