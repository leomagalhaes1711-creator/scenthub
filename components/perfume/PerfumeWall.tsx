import { Suspense } from "react";
import PerfumeShelf from "@/components/perfume/PerfumeShelf";
import PerfumeWallSkeleton from "@/components/perfume/PerfumeWallSkeleton";
import type { Perfume } from "@/types/perfume";

interface PerfumeWallProps {
  perfumes: Perfume[];
  isLoggedIn?: boolean;
  itemsPerShelf?: number;
}

/**
 * Main Perfume Wall container with shelf system
 * - Organizes perfumes into horizontal shelves (rows)
 * - Responsive: 1 col (mobile) → 2 col (sm) → 3 col (md) → 4 col (lg) → 5 col (xl)
 * - Staggered page load animation per shelf
 * - Suspense boundary with skeleton loading
 */
export default function PerfumeWall({
  perfumes,
  isLoggedIn = false,
  itemsPerShelf = 5,
}: PerfumeWallProps) {
  // Group perfumes into shelves
  const shelves: Perfume[][] = [];
  for (let i = 0; i < perfumes.length; i += itemsPerShelf) {
    shelves.push(perfumes.slice(i, i + itemsPerShelf));
  }

  if (perfumes.length === 0) {
    return (
      <div className="py-16 text-center" role="status">
        <p className="font-display text-2xl text-black mb-2">Nenhum perfume encontrado</p>
        <p className="text-gray-500">Tente ajustar os filtros ou limpar a pesquisa.</p>
      </div>
    );
  }

  return (
    <Suspense fallback={<PerfumeWallSkeleton shelfCount={shelves.length} itemsPerShelf={itemsPerShelf} />}>
      <div className="perfume-wall space-y-12" role="region" aria-label="Parede de perfumes">
        {shelves.map((shelfPerfumes, shelfIndex) => (
          <PerfumeShelf
            key={`shelf-${shelfIndex}`}
            perfumes={shelfPerfumes}
            shelfIndex={shelfIndex}
            isLoggedIn={isLoggedIn}
          />
        ))}
      </div>
    </Suspense>
  );
}

/**
 * Client wrapper for PerfumeWall to enable interactivity
 * Use this when you need the full interactive experience
 */
export function PerfumeWallClient({ perfumes, isLoggedIn = false, itemsPerShelf = 5 }: PerfumeWallProps) {
  return <PerfumeWall perfumes={perfumes} isLoggedIn={isLoggedIn} itemsPerShelf={itemsPerShelf} />;
}