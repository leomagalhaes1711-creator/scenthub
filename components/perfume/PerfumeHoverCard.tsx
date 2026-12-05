"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants, Transition } from "framer-motion";
import { CATEGORY_COLORS } from "@/lib/liquid";
import type { NoteCategory } from "@/types/note";
import type { Perfume } from "@/types/perfume";
import PerfumeImage from "@/components/perfume/perfume-image";

interface PerfumeHoverCardProps {
  perfume: Perfume;
  triggerRef: React.RefObject<HTMLElement | null>;
  isOpen: boolean;
  onClose: () => void;
  position?: "right" | "left" | "top" | "bottom";
}

type Position = "right" | "left" | "top" | "bottom";

const CARD_WIDTH = 320;
const CARD_HEIGHT = 420;
const GAP = 16; // gap between bottle and card
const VIEWPORT_PADDING = 24; // padding from viewport edges
const NAVBAR_HEIGHT = 72; // navbar height

/**
 * Smart-positioned floating card that appears on bottle hover
 * - Calculates best position based on available viewport space
 * - Prefers: right → left → top → bottom
 * - Avoids viewport edges, navbar, and other bottles
 * - Updates on scroll/resize
 */
export default function PerfumeHoverCard({
  perfume,
  triggerRef,
  isOpen,
  onClose,
  position: preferredPosition = "right",
}: PerfumeHoverCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<Position>(preferredPosition);
  const [cardStyle, setCardStyle] = useState<React.CSSProperties>({});

  const calculatePosition = useCallback(() => {
    if (!triggerRef.current || !cardRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Available space in each direction
    const spaceRight = viewportWidth - triggerRect.right - VIEWPORT_PADDING;
    const spaceLeft = triggerRect.left - VIEWPORT_PADDING;
    const spaceTop = triggerRect.top - NAVBAR_HEIGHT - VIEWPORT_PADDING;
    const spaceBottom = viewportHeight - triggerRect.bottom - VIEWPORT_PADDING;

    // Determine best position
    let bestPosition: Position = "right";
    let left = 0;
    let top = 0;

    // Try preferred position first, then fallbacks
    const positions: Position[] = [
      preferredPosition,
      "right",
      "left",
      "top",
      "bottom",
    ].filter((p, i, arr) => arr.indexOf(p) === i) as Position[];

    for (const pos of positions) {
      switch (pos) {
        case "right":
          if (spaceRight >= CARD_WIDTH) {
            bestPosition = "right";
            left = triggerRect.right + GAP;
            top = triggerRect.top + (triggerRect.height - CARD_HEIGHT) / 2;
            // Clamp to viewport
            top = Math.max(VIEWPORT_PADDING, Math.min(top, viewportHeight - CARD_HEIGHT - VIEWPORT_PADDING));
            break;
          }
          break;
        case "left":
          if (spaceLeft >= CARD_WIDTH) {
            bestPosition = "left";
            left = triggerRect.left - CARD_WIDTH - GAP;
            top = triggerRect.top + (triggerRect.height - CARD_HEIGHT) / 2;
            top = Math.max(VIEWPORT_PADDING, Math.min(top, viewportHeight - CARD_HEIGHT - VIEWPORT_PADDING));
            break;
          }
          break;
        case "top":
          if (spaceTop >= CARD_HEIGHT) {
            bestPosition = "top";
            left = triggerRect.left + (triggerRect.width - CARD_WIDTH) / 2;
            top = triggerRect.top - CARD_HEIGHT - GAP;
            left = Math.max(VIEWPORT_PADDING, Math.min(left, viewportWidth - CARD_WIDTH - VIEWPORT_PADDING));
            break;
          }
          break;
        case "bottom":
          if (spaceBottom >= CARD_HEIGHT) {
            bestPosition = "bottom";
            left = triggerRect.left + (triggerRect.width - CARD_WIDTH) / 2;
            top = triggerRect.bottom + GAP;
            left = Math.max(VIEWPORT_PADDING, Math.min(left, viewportWidth - CARD_WIDTH - VIEWPORT_PADDING));
            break;
          }
          break;
      }

      // If we found a valid position, break
      if (
        (bestPosition === "right" && spaceRight >= CARD_WIDTH) ||
        (bestPosition === "left" && spaceLeft >= CARD_WIDTH) ||
        (bestPosition === "top" && spaceTop >= CARD_HEIGHT) ||
        (bestPosition === "bottom" && spaceBottom >= CARD_HEIGHT)
      ) {
        break;
      }
    }

    // Fallback: force right with viewport clamping
    if (bestPosition === "right" && spaceRight < CARD_WIDTH) {
      left = Math.max(VIEWPORT_PADDING, viewportWidth - CARD_WIDTH - VIEWPORT_PADDING);
      top = Math.max(VIEWPORT_PADDING, Math.min(triggerRect.top, viewportHeight - CARD_HEIGHT - VIEWPORT_PADDING));
    }

    setPosition(bestPosition);
    setCardStyle({ left: `${left}px`, top: `${top}px` });
  }, [triggerRef, preferredPosition]);

  // Calculate position on open and on scroll/resize
  useEffect(() => {
    if (!isOpen) return;

    calculatePosition();

    const handleScroll = () => calculatePosition();
    const handleResize = () => calculatePosition();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen, calculatePosition]);

  // Close on escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Animation variants based on position
  const getVariants = (pos: Position): Variants => {
    const base: Variants = {
      hidden: { opacity: 0, scale: 0.95 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { type: "spring", damping: 25, stiffness: 300 } as Transition
      },
      exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } },
    };

    switch (pos) {
      case "right":
        return { ...base, hidden: { ...base.hidden, x: -20 }, exit: { ...base.exit, x: -20 } };
      case "left":
        return { ...base, hidden: { ...base.hidden, x: 20 }, exit: { ...base.exit, x: 20 } };
      case "top":
        return { ...base, hidden: { ...base.hidden, y: 20 }, exit: { ...base.exit, y: 20 } };
      case "bottom":
        return { ...base, hidden: { ...base.hidden, y: -20 }, exit: { ...base.exit, y: -20 } };
      default:
        return base;
    }
  };

  const variants = getVariants(position);

  if (!isOpen) return null;

  const liquidCategory = perfume.liquidCategory;
  const categoryColor = liquidCategory ? CATEGORY_COLORS[liquidCategory as NoteCategory] : "#b9bcc2";

  return (
    <AnimatePresence>
      <motion.div
        ref={cardRef}
        style={cardStyle}
        className="fixed z-50 w-[320px] max-h-[420px] bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden pointer-events-auto"
        variants={variants}
        initial="hidden"
        animate="visible"
        exit="exit"
        role="dialog"
        aria-label={`Detalhes de ${perfume.name}`}
        aria-describedby="hover-card-content"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/90 text-gray-400 hover:text-black hover:bg-white transition-colors shadow-sm border border-gray-200 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          aria-label="Fechar detalhes"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Card content */}
        <div id="hover-card-content" className="p-5 overflow-y-auto max-h-full">
          {/* Bottle image - smaller */}
          <div className="relative aspect-[4/5] w-full max-w-xs mx-auto mb-4">
            <PerfumeImage perfume={perfume} />
            {/* Category badge */}
            {liquidCategory && (
              <span
                className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium text-white shadow-md"
                style={{ backgroundColor: categoryColor }}
              >
                {liquidCategory}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="space-y-3 text-center">
            <p className="font-display-alt text-xl font-semibold text-black leading-tight tabular-nums">
              {perfume.name}
            </p>
            <p className="text-small text-gray-500">{perfume.brand}</p>

            {perfume.ratingCount > 0 && (
              <div className="flex items-center justify-center gap-1.5">
                <span className="text-lg font-medium text-black">{perfume.ratingAverage.toFixed(1)}</span>
                <span className="text-small text-gray-400">
                  ({perfume.ratingCount.toLocaleString("pt-PT")})
                </span>
              </div>
            )}

            <dl className="grid grid-cols-2 gap-3 text-small mt-2 pt-3 border-t border-gray-100">
              <div>
                <dt className="text-gray-500">Lançamento</dt>
                <dd className="font-medium text-black">{perfume.releaseYear ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Perfumista</dt>
                <dd className="font-medium text-black truncate">{perfume.perfumer ?? "—"}</dd>
              </div>
            </dl>

            {perfume.description && (
              <p className="text-small text-gray-600 leading-relaxed text-left mt-2">
                {perfume.description}
              </p>
            )}

            {/* Olfactory Notes */}
            {perfume.notes && (
              <div className="mt-4 pt-4 border-t border-gray-100 animate-reveal">
                <h4 className="text-small font-medium text-gray-500 text-left mb-3">Pirâmide Olfativa</h4>
                <div className="space-y-2">
                  {perfume.notes.top.length > 0 && (
                    <div className="text-left">
                      <span className="text-caption text-gray-400">Topo</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {perfume.notes.top.map((note, idx) => (
                          <span
                            key={`${note}-${idx}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200"
                          >
                            <span className="h-1 w-1 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[note] }} />
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {perfume.notes.heart.length > 0 && (
                    <div className="text-left">
                      <span className="text-caption text-gray-400">Coração</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {perfume.notes.heart.map((note, idx) => (
                          <span
                            key={`${note}-${idx}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200"
                          >
                            <span className="h-1 w-1 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[note] }} />
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {perfume.notes.base.length > 0 && (
                    <div className="text-left">
                      <span className="text-caption text-gray-400">Base</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {perfume.notes.base.map((note, idx) => (
                          <span
                            key={`${note}-${idx}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-gray-700 bg-gray-100 border border-gray-200"
                          >
                            <span className="h-1 w-1 rounded-full" style={{ backgroundColor: CATEGORY_COLORS[note] }} />
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* CTA */}
            <a
              href={`/perfumes/${perfume.id}`}
              onClick={onClose}
              className="mt-4 block w-full btn-primary"
            >
              Ver detalhes
            </a>
          </div>
        </div>

        {/* Arrow indicator */}
        <div
          className="absolute w-3 h-3 bg-white border border-gray-200 rotate-45 shadow-lg"
          style={{
            ...getArrowPosition(position),
            borderRight: "none",
            borderBottom: "none",
          }}
          aria-hidden="true"
        />
      </motion.div>
    </AnimatePresence>
  );
}

function getArrowPosition(position: Position) {
  switch (position) {
    case "right":
      return { left: "-6px", top: "50%", transform: "translateY(-50%) rotate(45deg)" };
    case "left":
      return { right: "-6px", top: "50%", transform: "translateY(-50%) rotate(225deg)" };
    case "top":
      return { bottom: "-6px", left: "50%", transform: "translateX(-50%) rotate(-135deg)" };
    case "bottom":
      return { top: "-6px", left: "50%", transform: "translateX(-50%) rotate(45deg)" };
  }
}