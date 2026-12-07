"use client";

import Image from "next/image";
import type { NoteCategory } from "@/types/note";
import { CATEGORY_COLORS } from "@/lib/liquid";
import { getNoteImage } from "@/lib/note-images";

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
 * Note image component
 * - Shows note-specific photo if available (from NOTE_IMAGES map)
 * - Falls back to category color with initial letter
 * - Consistent sizing for pyramid display
 */
export default function NoteImage({
  name,
  category,
  imageUrl,
  size = "md",
  showCategoryDot = false,
}: NoteImageProps) {
  const sizeValues = {
    sm: { class: "w-8 h-8", size: "32px" },
    md: { class: "w-10 h-10", size: "40px" },
    lg: { class: "w-12 h-12", size: "48px" },
  };

  const categoryColor = CATEGORY_COLORS[category] || "#b9bcc2";
  const resolvedImageUrl = imageUrl ?? getNoteImage(name);
  const { class: sizeClass, size: sizeValue } = sizeValues[size];

  return (
    <div className="relative flex-shrink-0" aria-label={name}>
      <div className={`relative rounded-full ${sizeClass} overflow-hidden border`} style={{ borderColor: categoryColor }}>
        {resolvedImageUrl ? (
          <Image
            src={resolvedImageUrl}
            alt={name}
            fill
            className="object-cover"
            sizes={sizeValue}
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full" style={{ backgroundColor: `${categoryColor}20` }}>
            <span className="text-sm font-medium" style={{ color: categoryColor }}>
              {name.charAt(0)}
            </span>
          </div>
        )}
      </div>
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