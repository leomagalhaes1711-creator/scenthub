"use client";

import PerfumeBottle from "@/components/perfume/PerfumeBottle";
import type { Perfume } from "@/types/perfume";

interface PerfumeGridProps {
  perfumes: Perfume[];
  isLoggedIn?: boolean;
}

/**
 * Simple responsive grid of perfumes
 * - 1 col (mobile) → 2 col (sm) → 3 col (md) → 4 col (lg) → 5 col (xl)
 * - Staggered entrance animation
 * - Each item links to perfume detail page
 */
export default function PerfumeGrid({
  perfumes,
  isLoggedIn = false,
}: PerfumeGridProps) {
  if (perfumes.length === 0) {
    return (
      <div className="py-16 text-center" role="status">
        <p className="font-display text-2xl text-black mb-2">Nenhum perfume encontrado</p>
        <p className="text-gray-500">Tente ajustar os filtros ou limpar a pesquisa.</p>
      </div>
    );
  }

  return (
    <div
      className="perfume-grid"
      role="list"
      aria-label="Lista de perfumes"
    >
      {perfumes.map((perfume, index) => (
        <article
          key={perfume.id}
          className="group"
          role="listitem"
        >
          <a
            href={`/perfumes/${perfume.id}`}
            className="block"
            aria-label={`Ver detalhes de ${perfume.name} por ${perfume.brand}`}
          >
            <PerfumeBottle
              perfume={perfume}
              priority={index < 4}
              index={index}
            />

            {/* Info below bottle */}
            <div className="mt-3 text-center">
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
          </a>
        </article>
      ))}
    </div>
  );
}