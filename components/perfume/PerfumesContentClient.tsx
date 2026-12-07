"use client";

import PerfumeGrid from "@/components/perfume/PerfumeGrid";
import type { Perfume } from "@/types/perfume";

interface PerfumesContentClientProps {
  perfumes: Perfume[];
  isLoggedIn: boolean;
  hasFilters: boolean;
}

export default function PerfumesContentClient({
  perfumes,
  isLoggedIn,
  hasFilters,
}: PerfumesContentClientProps) {
  return (
    <div>
      <PerfumeGrid perfumes={perfumes} isLoggedIn={isLoggedIn} />

      {perfumes.length === 0 && (
        <div className="mt-16 text-center animate-reveal">
          <p className="font-display text-2xl text-black">Nenhum perfume encontrado</p>
          <p className="mt-2 text-gray-500">
            {hasFilters
              ? "Tente ajustar os filtros ou limpar a pesquisa."
              : "Experimente outro nome ou marca."}
          </p>
        </div>
      )}
    </div>
  );
}