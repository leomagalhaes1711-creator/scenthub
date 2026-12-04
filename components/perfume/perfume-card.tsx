import Image from "next/image";
import Link from "next/link";
import PerfumeBottle from "@/components/perfume/perfume-bottle";
import PerfumeImage from "@/components/perfume/perfume-image";
import { getBottleVariant } from "@/lib/liquid";
import type { Perfume } from "@/types/perfume";

interface PerfumeCardProps {
  perfume: Perfume;
  isLoggedIn?: boolean;
  priority?: boolean;
}

export default function PerfumeCard({
  perfume,
  isLoggedIn = false,
  priority = false,
}: PerfumeCardProps) {
  const hasPhoto = Boolean(perfume.imageUrl);

  return (
    <article className="card-perfume group">
      <Link href={`/perfumes/${perfume.id}`} className="block group" aria-label={`${perfume.name} por ${perfume.brand}`}>
        {/* Imagem do frasco - limpa, sem overlays */}
        <div className="card-perfume-image">
          <PerfumeImage
            perfume={perfume}
            priority={priority}
          />
        </div>

        {/* Info do perfume */}
        <div className="card-perfume-info">
          <h3 className="card-perfume-name">{perfume.name}</h3>
          <p className="card-perfume-brand">{perfume.brand}</p>

          {perfume.ratingCount > 0 && (
            <div className="card-perfume-rating" aria-label={`Avaliação média ${perfume.ratingAverage.toFixed(1)} de 5, ${perfume.ratingCount} avaliações`}>
              <span className="text-gray-600 font-medium">{perfume.ratingAverage.toFixed(1)}</span>
              <span className="text-gray-400">({perfume.ratingCount.toLocaleString("pt-PT")})</span>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}

/* Skeleton para loading state */
export function PerfumeCardSkeleton() {
  return (
    <article className="card-perfume" aria-hidden="true">
      <div className="card-perfume-image skeleton-image" />
      <div className="card-perfume-info">
        <div className="skeleton-title" />
        <div className="skeleton-text-short mt-2" />
        <div className="skeleton-text-short mt-3" />
      </div>
    </article>
  );
}