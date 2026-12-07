"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Perfume } from "@/types/perfume";
import PerfumeImage from "@/components/perfume/perfume-image";
import { CATEGORY_COLORS } from "@/lib/liquid";
import { shelfConfig, generateBottlePositions } from "@/lib/shelf-config";

interface PerfumeShelfInteractiveProps {
  perfumes: Perfume[];
  shelfImage?: string;
  shelfHeight?: number;
  bottleHeight?: number;
  bottleGap?: number;
  paddingHorizontal?: number;
  isLoggedIn?: boolean;
  customPositions?: number[];
  onMoreInfo?: (perfume: Perfume) => void;
}

interface BottlePosition {
  left: number;
  bottom: number;
  scale: number;
  rotation: number;
}

export default function PerfumeShelfInteractive({
  perfumes,
  shelfImage = shelfConfig.backgroundImage,
  shelfHeight = shelfConfig.shelfHeight,
  bottleHeight = shelfConfig.bottleHeight,
  bottleGap = shelfConfig.transitionDuration, // Not used directly but kept for compatibility
  paddingHorizontal = 60,
  isLoggedIn = false,
  customPositions,
  onMoreInfo,
}: PerfumeShelfInteractiveProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const shelfRef = useRef<HTMLDivElement>(null);
  const bottleRefs = useRef<(HTMLDivElement | null)[]>([]);

  const positions = useRef<BottlePosition[]>([]);
  if (positions.current.length !== perfumes.length) {
    const defaultPositions = generateBottlePositions(perfumes.length);
    positions.current = perfumes.map((_, index) => {
      const custom = customPositions?.[index];
      return {
        left: custom ?? defaultPositions[index],
        bottom: 15,
        scale: 1,
        rotation: (Math.random() - 0.5) * 2,
      };
    });
  }

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onMoreInfo?.(perfumes[index]);
    }
    if (e.key === "ArrowRight" && index < perfumes.length - 1) {
      e.preventDefault();
      bottleRefs.current[index + 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      bottleRefs.current[index - 1]?.focus();
    }
  };

  if (perfumes.length === 0) {
    return (
      <div className="py-16 text-center" role="status" aria-live="polite">
        <p className="font-display text-2xl text-black mb-2">Nenhum perfume na estante</p>
        <p className="text-gray-500">Adicione perfumes para ver a estante.</p>
      </div>
    );
  }

  return (
    <div
      ref={shelfRef}
      className="perfume-shelf-interactive relative"
      role="list"
      aria-label="Estante de perfumes"
      style={{ height: shelfHeight }}
    >
      {shelfImage && (
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url(${shelfImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center bottom",
            backgroundRepeat: "no-repeat",
            borderRadius: "16px",
          }}
          aria-hidden="true"
        />
      )}

      {!shelfImage && (
        <div
          className="absolute inset-0 w-full h-full rounded-xl"
          style={{
            background: "linear-gradient(180deg, #f7f5f0 0%, #efeae0 50%, #e8e2d8 100%)",
            border: "1px solid #e0dcc8",
            boxShadow: "inset 0 2px 8px rgba(0,0,0,0.05), inset 0 -2px 8px rgba(255,255,255,0.5)",
          }}
          aria-hidden="true"
        >
          <div className="absolute bottom-0 left-0 right-0 h-8" style={{
            background: "linear-gradient(180deg, #d4c8b8 0%, #c4b8a8 100%)",
            borderTop: "1px solid #b8aca0",
          }} />
          <div className="absolute bottom-8 left-0 right-0 h-1" style={{
            background: "linear-gradient(180deg, #a89888 0%, #988878 100%)",
          }} />
        </div>
      )}

      <div
        className="absolute inset-0 flex items-end justify-center px-8"
        style={{
          paddingLeft: paddingHorizontal,
          paddingRight: paddingHorizontal,
          paddingBottom: "15%",
          pointerEvents: "none",
        }}
        role="list"
      >
        {perfumes.map((perfume, index) => {
          const pos = positions.current[index];
          const isHovered = hoveredIndex === index;
          const isFocused = focusedIndex === index;

          return (
            <div
              key={perfume.id}
              ref={(el) => { bottleRefs.current[index] = el; }}
              className="relative flex-shrink-0"
              style={{
                left: `calc(${pos.left}% - ${bottleHeight * 0.35}px)`,
                bottom: `${pos.bottom}%`,
                transform: `scale(${pos.scale}) rotate(${pos.rotation}deg)`,
                pointerEvents: "auto",
                zIndex: isHovered || isFocused ? 20 : 10,
                transition: "transform 200ms cubic-bezier(0.25, 0.46, 0.45, 0.94), z-index 0ms",
              }}
              role="listitem"
              tabIndex={0}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() => setFocusedIndex(null)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              aria-label={`${perfume.name} por ${perfume.brand}${perfume.notes ? ", tem notas olfativas" : ""}`}
            >
              <PerfumeImage
                perfume={perfume}
                className={`w-[${bottleHeight * 0.7}px] h-[${bottleHeight}px] transition-all duration-300 ${
                  isHovered || isFocused
                    ? "scale-105 -translate-y-4"
                    : ""
                }`}
              />

              <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-[160px] text-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <p className="font-display-alt text-xs font-medium text-black leading-tight tabular-nums truncate">
                  {perfume.name}
                </p>
                <p className="text-[10px] text-gray-500 truncate mt-0.5">{perfume.brand}</p>
              </div>

              <AnimatePresence>
                {(isHovered || isFocused) && (
                  <motion.div
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-[320px] z-50"
                    initial={{ opacity: 0, y: 16, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.95 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    role="dialog"
                    aria-label={`Notas olfativas de ${perfume.name}`}
                  >
                    <PerfumeHoverCardContent
                      perfume={perfume}
                      onMoreInfo={() => onMoreInfo?.(perfume)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {!shelfImage && (
        <>
          <div className="absolute bottom-0 left-4 w-2 h-20 rounded-t" style={{
            background: "linear-gradient(180deg, #8b7a6a 0%, #6b5a4a 100%)",
            boxShadow: "2px 0 4px rgba(0,0,0,0.1)",
          }} aria-hidden="true" />
          <div className="absolute bottom-0 right-4 w-2 h-20 rounded-t" style={{
            background: "linear-gradient(180deg, #8b7a6a 0%, #6b5a4a 100%)",
            boxShadow: "-2px 0 4px rgba(0,0,0,0.1)",
          }} aria-hidden="true" />
        </>
      )}
    </div>
  );
}

function PerfumeHoverCardContent({
  perfume,
  onMoreInfo,
}: {
  perfume: Perfume;
  onMoreInfo: () => void;
}) {
  const liquidCategory = perfume.liquidCategory;
  const categoryColor = liquidCategory ? CATEGORY_COLORS[liquidCategory] : "#b9bcc2";

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden p-5">
      <div className="flex items-start gap-4 mb-4">
        <div className="relative aspect-[3/4] w-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
          <PerfumeImage perfume={perfume} className="w-full h-full" priority />
          {liquidCategory && (
            <span
              className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-medium text-white shadow-md"
              style={{ backgroundColor: categoryColor }}
            >
              {liquidCategory}
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0 text-left">
          <p className="font-display-alt text-lg font-semibold text-black leading-tight tabular-nums truncate">
            {perfume.name}
          </p>
          <p className="text-small text-gray-500 mt-0.5">{perfume.brand}</p>
          {perfume.ratingCount > 0 && (
            <div className="flex items-center gap-1.5 mt-2">
              <span className="text-base font-medium text-black">{perfume.ratingAverage.toFixed(1)}</span>
              <span className="text-small text-gray-400">({perfume.ratingCount.toLocaleString("pt-PT")})</span>
            </div>
          )}
        </div>
      </div>

      {perfume.notes && (
        <div className="space-y-3 mb-4 pt-3 border-t border-gray-100 animate-fade-in">
          <h4 className="text-small font-medium text-gray-500">Pirâmide Olfativa</h4>

          {perfume.notes.top.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-caption text-gray-400 flex items-center gap-1.5">
                <span className="w-10 text-right font-mono">Topo</span>
                <span className="h-0.5 flex-1 bg-gray-200" />
              </span>
              <div className="flex flex-wrap gap-1.5 ml-12">
                {perfume.notes.top.map((note, idx) => (
                  <NoteBadge key={`${note}-${idx}`} note={note} />
                ))}
              </div>
            </div>
          )}

          {perfume.notes.heart.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-caption text-gray-400 flex items-center gap-1.5">
                <span className="w-10 text-right font-mono">Coração</span>
                <span className="h-0.5 flex-1 bg-gray-200" />
              </span>
              <div className="flex flex-wrap gap-1.5 ml-12">
                {perfume.notes.heart.map((note, idx) => (
                  <NoteBadge key={`${note}-${idx}`} note={note} />
                ))}
              </div>
            </div>
          )}

          {perfume.notes.base.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-caption text-gray-400 flex items-center gap-1.5">
                <span className="w-10 text-right font-mono">Base</span>
                <span className="h-0.5 flex-1 bg-gray-200" />
              </span>
              <div className="flex flex-wrap gap-1.5 ml-12">
                {perfume.notes.base.map((note, idx) => (
                  <NoteBadge key={`${note}-${idx}`} note={note} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="h-px bg-gray-200 mx-[-20px] my-3" />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onMoreInfo();
        }}
        className="w-full btn-primary group"
        style={{ fontSize: "0.875rem", padding: "0.75rem 1rem" }}
      >
        <span className="flex items-center justify-center gap-2">
          Mais informações
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </button>
    </div>
  );
}

function NoteBadge({ note }: { note: string }) {
  const color = CATEGORY_COLORS[note as keyof typeof CATEGORY_COLORS] || "#b9bcc2";

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200"
      title={note}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      {note}
    </span>
  );
}