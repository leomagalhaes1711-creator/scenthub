"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PerfumeBottle from "@/components/perfume/PerfumeBottle";
import { useState, type RefObject } from "react";
import type { Perfume } from "@/types/perfume";

interface PerfumeShelfProps {
  perfumes: Perfume[];
  shelfIndex: number;
  isLoggedIn?: boolean;
}

/**
 * Shelf row container for perfume bottles
 * - Responsive grid: 1 col (mobile) → 2 col (sm) → 3 col (md) → 4 col (lg) → 5 col (xl)
 * - Staggered animation per bottle
 * - Each item links to the perfume detail page
 */
export default function PerfumeShelf({
  perfumes,
  shelfIndex,
  isLoggedIn = false,
}: PerfumeShelfProps) {
  // Create refs for each bottle
  const refs = perfumes.map(() => ({ current: null as HTMLElement | null }));

  return (
    <div
      className="perfume-shelf"
      role="list"
      aria-label={`Prateleira ${shelfIndex + 1}`}
    >
      {perfumes.map((perfume, index) => {
        const globalIndex = shelfIndex * 5 + index;
        const ref = refs[index];

        return (
          <Link
            key={perfume.id}
            href={`/perfumes/${perfume.id}`}
            className="shelf-item group block"
            role="listitem"
            aria-label={`Ver detalhes de ${perfume.name} por ${perfume.brand}`}
          >
            <PerfumeBottle
              ref={ref as React.RefObject<HTMLDivElement>}
              perfume={perfume}
              priority={globalIndex < 4}
              index={globalIndex}
            />

            {/* Bottle info below */}
            <div className="shelf-item-info mt-3 text-center">
              <h3 className="font-display-alt text-base font-medium text-black leading-snug group-hover:underline group-hover:underline-offset-2 transition-all duration-200 tabular-nums">
                {perfume.name}
              </h3>
              <p className="text-small text-gray-500 mt-0.5">{perfume.brand}</p>
              {perfume.ratingCount > 0 && (
                <div className="flex items-center justify-center gap-1 mt-1.5">
                  <span className="text-small font-medium text-black">{perfume.ratingAverage.toFixed(1)}</span>
                  <span className="text-small text-gray-400">({perfume.ratingCount.toLocaleString("pt-PT")})</span>
                </div>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}