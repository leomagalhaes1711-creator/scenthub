"use client";

import { Suspense } from "react";
import { useRef, useEffect, useCallback } from "react";
import RecordVinyl from "@/components/perfume/RecordVinyl";
import { useRecordWall } from "@/hooks/useRecordWall";
import type { Perfume } from "@/types/perfume";
import RecordWallSkeleton from "@/components/perfume/RecordWallSkeleton";

interface PerfumeRecordWallProps {
  perfumes: Perfume[];
  isLoggedIn?: boolean;
  /** Records per row (responsive override handled by CSS grid) */
  itemsPerRow?: number;
  /** Show view toggle (shelf vs record wall) */
  showViewToggle?: boolean;
  /** Current view mode */
  viewMode?: "shelf" | "record";
  /** Callback when view mode changes */
  onViewModeChange?: (mode: "shelf" | "record") => void;
}

/**
 * Vinyl Record Wall - Perfumes displayed as 12-inch vinyl records
 * - Circular records with groove texture and center labels
 * - Liquid color as vinyl color (from perfume.liquidColor)
 * - Hover: lifts, slow rotation, shows details
 * - Staggered entrance animation
 * - Full keyboard navigation (arrow keys, Home/End, Enter/Space to select)
 * - Accessible: role="list", aria-label, focus management
 * - Responsive grid: 2-6 columns based on viewport
 */
export default function PerfumeRecordWall({
  perfumes,
  isLoggedIn = false,
  itemsPerRow = 5,
  showViewToggle = false,
  viewMode = "record",
  onViewModeChange,
}: PerfumeRecordWallProps) {
  const {
    focusedIndex,
    hoveredIndex,
    expandedIndex,
    setFocusedIndex,
    setHoveredIndex,
    toggleExpanded,
    closeExpanded,
    handleKeyDown,
    getTabIndex,
    prefersReducedMotion,
    viewport,
  } = useRecordWall(perfumes, { itemsPerRow });

  const containerRef = useRef<HTMLDivElement>(null);
  const recordRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Ensure refs array matches perfumes length
  useEffect(() => {
    recordRefs.current = perfumes.map(() => null);
  }, [perfumes.length]);

  const handleRecordFocus = useCallback((index: number) => {
    setFocusedIndex(index);
    recordRefs.current[index]?.focus();
  }, [setFocusedIndex]);

  const handleRecordBlur = useCallback(() => {
    setFocusedIndex(null);
  }, [setFocusedIndex]);

  const handleRecordHover = useCallback((index: number | null) => {
    setHoveredIndex(index);
  }, [setHoveredIndex]);

  const handleRecordToggle = useCallback((index: number) => {
    toggleExpanded(index);
  }, [toggleExpanded]);

  const handleRecordClose = useCallback(() => {
    closeExpanded();
  }, [closeExpanded]);

  const handleContainerKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (focusedIndex === null && (e.key === "ArrowRight" || e.key === "ArrowDown")) {
        e.preventDefault();
        handleRecordFocus(0);
      }
    },
    [focusedIndex, handleRecordFocus]
  );

  if (perfumes.length === 0) {
    return (
      <div className="py-16 text-center" role="status" aria-live="polite">
        <p className="font-display text-2xl text-black mb-2">Nenhum perfume encontrado</p>
        <p className="text-gray-500">Tente ajustar os filtros ou limpar a pesquisa.</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="record-wall"
      role="region"
      aria-label="Parede de discos de perfume"
      tabIndex={0}
      onKeyDown={handleContainerKeyDown}
    >
      {showViewToggle && (
        <div className="flex justify-end mb-6">
          <div className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 p-1" role="group" aria-label="Visualização">
            <button
              type="button"
              onClick={() => onViewModeChange?.("shelf")}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === "shelf"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:text-black hover:bg-gray-100"
              }`}
              aria-pressed={viewMode === "shelf"}
            >
              Prateleiras
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange?.("record")}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === "record"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:text-black hover:bg-gray-100"
              }`}
              aria-pressed={viewMode === "record"}
            >
              Discos
            </button>
          </div>
        </div>
      )}

      <ul
        className="record-grid"
        role="list"
        aria-label={`${perfumes.length} perfumes como discos de vinil`}
      >
        {perfumes.map((perfume, index) => (
          <li key={perfume.id} className="record-item">
            <RecordVinyl
              ref={(el) => { recordRefs.current[index] = el as unknown as HTMLDivElement; }}
              perfume={perfume}
              size={280}
              index={index}
              isFocused={focusedIndex === index}
              isHovered={hoveredIndex === index}
              isExpanded={expandedIndex === index}
              onToggleExpand={() => handleRecordToggle(index)}
              onClose={handleRecordClose}
              cardPosition="right"
            />
          </li>
        ))}
      </ul>

      {/* Focus ring announcement for screen readers */}
      {focusedIndex !== null && (
        <div className="visually-hidden" aria-live="polite" aria-atomic="true">
          {perfumes[focusedIndex]?.name}, foco recebido
        </div>
      )}
    </div>
  );
}

/**
 * Client wrapper for PerfumeRecordWall to enable interactivity
 * Use this when you need the full interactive experience
 */
export function PerfumeRecordWallClient({
  perfumes,
  isLoggedIn = false,
  itemsPerRow = 5,
  showViewToggle = false,
  viewMode = "record",
  onViewModeChange,
}: PerfumeRecordWallProps) {
  return (
    <Suspense fallback={<RecordWallSkeleton itemsPerShelf={itemsPerRow} />}>
      <PerfumeRecordWall
        perfumes={perfumes}
        isLoggedIn={isLoggedIn}
        itemsPerRow={itemsPerRow}
        showViewToggle={showViewToggle}
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
      />
    </Suspense>
  );
}