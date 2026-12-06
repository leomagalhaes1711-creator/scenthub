"use client";

import Image from "next/image";
import type { NoteCategory } from "@/types/note";
import { CATEGORY_COLORS } from "@/lib/liquid";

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
 * - Falls back to category color circle with initial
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

  const fontSizeClasses = {
    sm: "text-[10px]",
    md: "text-xs",
    lg: "text-sm",
  };

  const categoryColor = CATEGORY_COLORS[category] || "#b9bcc2";
  const initial = name.charAt(0).toUpperCase();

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
          className={`flex items-center justify-center rounded-full ${sizeClasses[size]} ${fontSizeClasses[size]} font-medium`}
          style={{
            backgroundColor: categoryColor,
            color: "#fff",
            border: "1px solid var(--color-border)",
          }}
          aria-hidden="true"
        >
          {initial}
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