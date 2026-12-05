"use client";

import { useState, useEffect } from "react";
import PerfumeWall from "@/components/perfume/PerfumeWall";
import PerfumeRecordWallClient from "@/components/perfume/PerfumeRecordWall";
import ViewToggle from "@/components/perfume/ViewToggle";
import type { Perfume } from "@/types/perfume";

type ViewMode = "shelf" | "record";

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
  const [viewMode, setViewMode] = useState<ViewMode>("shelf");
  const [mounted, setMounted] = useState(false);

  // Read from localStorage on mount
  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem("parfymer-view-mode");
      if (stored === "shelf" || stored === "record") {
        setViewMode(stored);
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const handleViewModeChange = (newMode: ViewMode) => {
    setViewMode(newMode);
    try {
      localStorage.setItem("parfymer-view-mode", newMode);
    } catch {
      // Ignore localStorage errors
    }
  };

  return (
    <div>
      <ViewToggle defaultMode={viewMode} onChange={handleViewModeChange} />

      {viewMode === "shelf" ? (
        <PerfumeWall perfumes={perfumes} isLoggedIn={isLoggedIn} itemsPerShelf={5} />
      ) : (
        <PerfumeRecordWallClient
          perfumes={perfumes}
          isLoggedIn={isLoggedIn}
          itemsPerRow={5}
        />
      )}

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