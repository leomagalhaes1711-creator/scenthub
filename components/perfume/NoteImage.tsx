"use client";

import Image from "next/image";
import type { NoteCategory } from "@/types/note";
import { CATEGORY_COLORS } from "@/lib/liquid";
import { CATEGORY_ICONS } from "./perfume-notes";

interface NoteImageProps {
  /** Note name (used for alt text) */
  name: string;
  /** Note category (used for fallback color) */
  category: NoteCategory;
  /** Optional image URL */
  imageUrl?: string | null;
  /** Size variant */
  size?: "sm" | "md" | "lg";
  /** Show category color indicator */
  showCategoryDot?: boolean;
}

/**
 * Minimalistic note image component
 * - Shows note photo if available
 * - Falls back to category SVG icon (olfastory-style minimalist line art)
 * - Consistent sizing for pyramid display
 */
export default function NoteImage({
  name,
  category,
  imageUrl,
  size = "md",
  showCategoryDot = false,
}: NoteImageProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const iconSizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const categoryColor = CATEGORY_COLORS[category] || "#b9bcc2";
  const Icon = CATEGORY_ICONS[category];

  return (
    <div className="relative flex-shrink-0" aria-label={name}>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={name}
          fill
          sizes={sizeClasses[size]}
          className={`object-cover rounded-full ${sizeClasses[size]}`}
          style={{ border: "1px solid var(--color-border)" }}
        />
      ) : (
        <div
          className={`flex items-center justify-center rounded-full ${sizeClasses[size]} bg-white border`}
          style={{ borderColor: categoryColor }}
          aria-hidden="true"
        >
          {Icon && (
            <span className="flex-shrink-0" style={{ color: categoryColor }}>
              {Icon}
            </span>
          )}
        </div>
      )}
      {showCategoryDot && (
        <span
          className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white"
          style={{ backgroundColor: categoryColor }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}