"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import type { Perfume } from "@/types/perfume";

type Position = "right" | "left" | "top" | "bottom";

/**
 * Configuration options for the record wall hook
 */
export interface UseRecordWallOptions {
  /** Number of records visible per row (responsive) */
  itemsPerRow?: number;
  /** Debounce delay for hover state in ms */
  hoverDebounceMs?: number;
  /** Enable keyboard navigation */
  enableKeyboardNav?: boolean;
  /** Enable reduced motion support */
  enableReducedMotion?: boolean;
}

/**
 * Return type for useRecordWall hook
 */
export interface UseRecordWallReturn {
  /** Currently focused record index */
  focusedIndex: number | null;
  /** Currently hovered record index */
  hoveredIndex: number | null;
  /** Index of expanded record (showing details) */
  expandedIndex: number | null;
  /** Set focused index (for roving tabindex) */
  setFocusedIndex: (index: number | null) => void;
  /** Set hovered index with debounce */
  setHoveredIndex: (index: number | null) => void;
  /** Toggle expanded state for a record */
  toggleExpanded: (index: number) => void;
  /** Close expanded record */
  closeExpanded: () => void;
  /** Handle keyboard navigation */
  handleKeyDown: (e: React.KeyboardEvent, count: number) => void;
  /** Get roving tabindex for a record */
  getTabIndex: (index: number) => number;
  /** Check if reduced motion is preferred */
  prefersReducedMotion: boolean;
  /** Viewport dimensions for positioning */
  viewport: { width: number; height: number } | null;
}

/**
 * Custom hook for Record Wall interactions
 * - Keyboard navigation (arrow keys, Home/End, Enter/Space)
 * - Focus management (roving tabindex pattern)
 * - Hover state tracking with debounce
 * - Viewport-aware positioning for hover cards
 * - Reduced motion support
 */
export function useRecordWall(
  records: Perfume[],
  options: UseRecordWallOptions = {}
): UseRecordWallReturn {
  const {
    itemsPerRow = 5,
    hoverDebounceMs = 120,
    enableKeyboardNav = true,
    enableReducedMotion = true,
  } = options;

  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndexState] = useState<number | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [viewport, setViewport] = useState<{ width: number; height: number } | null>(null);

  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotionQueryRef = useRef<MediaQueryList | null>(null);

  // Initialize reduced motion preference
  useEffect(() => {
    if (!enableReducedMotion) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionQueryRef.current = query;
    setPrefersReducedMotion(query.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    query.addEventListener("change", handler);

    return () => query.removeEventListener("change", handler);
  }, [enableReducedMotion]);

  // Track viewport dimensions for positioning
  useEffect(() => {
    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    window.addEventListener("scroll", updateViewport, { passive: true });

    return () => {
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("scroll", updateViewport);
    };
  }, []);

  // Debounced hover setter
  const setHoveredIndex = useCallback(
    (index: number | null) => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }

      if (index === null) {
        setHoveredIndexState(null);
        return;
      }

      hoverTimeoutRef.current = setTimeout(() => {
        setHoveredIndexState(index);
      }, hoverDebounceMs);
    },
    [hoverDebounceMs]
  );

  // Toggle expanded state
  const toggleExpanded = useCallback((index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  }, []);

  // Close expanded record
  const closeExpanded = useCallback(() => {
    setExpandedIndex(null);
  }, []);

  // Keyboard navigation handler
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, count: number) => {
      if (!enableKeyboardNav) return;
      if (count === 0) return;

      const currentIndex = focusedIndex ?? expandedIndex ?? hoveredIndex ?? 0;
      let newIndex = currentIndex;

      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          newIndex = Math.min(currentIndex + 1, count - 1);
          break;
        case "ArrowLeft":
          e.preventDefault();
          newIndex = Math.max(currentIndex - 1, 0);
          break;
        case "ArrowDown":
          e.preventDefault();
          newIndex = Math.min(currentIndex + itemsPerRow, count - 1);
          break;
        case "ArrowUp":
          e.preventDefault();
          newIndex = Math.max(currentIndex - itemsPerRow, 0);
          break;
        case "Home":
          e.preventDefault();
          newIndex = 0;
          break;
        case "End":
          e.preventDefault();
          newIndex = count - 1;
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          if (expandedIndex === currentIndex) {
            setExpandedIndex(null);
          } else {
            setExpandedIndex(currentIndex);
          }
          return; // Don't update focus for Enter/Space
        case "Escape":
          e.preventDefault();
          setExpandedIndex(null);
          setFocusedIndex(null);
          return;
        default:
          return;
      }

      setFocusedIndex(newIndex);
      setHoveredIndexState(newIndex);
    },
    [focusedIndex, expandedIndex, hoveredIndex, itemsPerRow, enableKeyboardNav]
  );

  // Roving tabindex: only the focused element is tabbable
  const getTabIndex = useCallback(
    (index: number) => {
      if (focusedIndex === index) return 0;
      if (focusedIndex === null && index === 0) return 0;
      return -1;
    },
    [focusedIndex]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  return {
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
  };
}

/**
 * Calculate optimal position for a hover card relative to a trigger element
 * Returns position and style for the card
 */
export interface HoverCardPosition {
  position: "right" | "left" | "top" | "bottom";
  style: React.CSSProperties;
}

export function calculateHoverCardPosition(
  triggerRef: React.RefObject<HTMLElement | null>,
  cardWidth: number,
  cardHeight: number,
  preferredPosition: "right" | "left" | "top" | "bottom" = "right",
  viewportPadding: number = 24,
  navbarHeight: number = 72,
  gap: number = 16
): HoverCardPosition | null {
  if (!triggerRef.current) return null;

  const triggerRect = triggerRef.current.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  // Available space in each direction
  const spaceRight = viewportWidth - triggerRect.right - viewportPadding;
  const spaceLeft = triggerRect.left - viewportPadding;
  const spaceTop = triggerRect.top - navbarHeight - viewportPadding;
  const spaceBottom = viewportHeight - triggerRect.bottom - viewportPadding;

    // Try preferred position first, then fallbacks
  const positions = [
    preferredPosition,
    "right",
    "left",
    "top",
    "bottom",
  ].filter((p, i, arr) => arr.indexOf(p) === i) as ("right" | "left" | "top" | "bottom")[];

  for (const pos of positions) {
    let left = 0;
    let top = 0;

    switch (pos) {
      case "right":
        if (spaceRight >= cardWidth) {
          left = triggerRect.right + gap;
          top = triggerRect.top + (triggerRect.height - cardHeight) / 2;
          top = Math.max(viewportPadding, Math.min(top, viewportHeight - cardHeight - viewportPadding));
          return { position: pos, style: { left: `${left}px`, top: `${top}px` } };
        }
        break;
      case "left":
        if (spaceLeft >= cardWidth) {
          left = triggerRect.left - cardWidth - gap;
          top = triggerRect.top + (triggerRect.height - cardHeight) / 2;
          top = Math.max(viewportPadding, Math.min(top, viewportHeight - cardHeight - viewportPadding));
          return { position: pos, style: { left: `${left}px`, top: `${top}px` } };
        }
        break;
      case "top":
        if (spaceTop >= cardHeight) {
          left = triggerRect.left + (triggerRect.width - cardWidth) / 2;
          top = triggerRect.top - cardHeight - gap;
          left = Math.max(viewportPadding, Math.min(left, viewportWidth - cardWidth - viewportPadding));
          return { position: pos, style: { left: `${left}px`, top: `${top}px` } };
        }
        break;
      case "bottom":
        if (spaceBottom >= cardHeight) {
          left = triggerRect.left + (triggerRect.width - cardWidth) / 2;
          top = triggerRect.bottom + gap;
          left = Math.max(viewportPadding, Math.min(left, viewportWidth - cardWidth - viewportPadding));
          return { position: pos, style: { left: `${left}px`, top: `${top}px` } };
        }
        break;
    }
  }

  // Fallback: force right with viewport clamping
  const left = Math.max(viewportPadding, viewportWidth - cardWidth - viewportPadding);
  const top = Math.max(
    viewportPadding,
    Math.min(triggerRect.top, viewportHeight - cardHeight - viewportPadding)
  );
  return { position: "right", style: { left: `${left}px`, top: `${top}px` } };
}