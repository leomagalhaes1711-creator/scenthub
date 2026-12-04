"use client";

import { motion } from "framer-motion";

interface PerfumeWallSkeletonProps {
  shelfCount?: number;
  itemsPerShelf?: number;
}

/**
 * Loading skeleton matching the PerfumeWall layout
 * - Staggered fade-in animation
 * - Matches shelf structure and bottle proportions
 * - Responsive grid matching final layout
 */
export default function PerfumeWallSkeleton({
  shelfCount = 3,
  itemsPerShelf = 4,
}: PerfumeWallSkeletonProps) {
  return (
    <div className="perfume-wall-skeleton space-y-12" role="status" aria-label="A carregar perfumes">
      {Array.from({ length: shelfCount }, (_, shelfIndex) => (
        <motion.div
          key={`shelf-${shelfIndex}`}
          className="perfume-shelf"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(1, 1fr)",
            gap: "1.5rem",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            damping: 25,
            stiffness: 200,
            delay: shelfIndex * 0.1,
          }}
          role="list"
          aria-label={`Prateleira ${shelfIndex + 1} (carregando)`}
        >
          {Array.from({ length: itemsPerShelf }, (_, itemIndex) => (
            <motion.div
              key={`shelf-${shelfIndex}-item-${itemIndex}`}
              className="shelf-item"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 200,
                delay: shelfIndex * 0.1 + itemIndex * 0.06,
              }}
              role="listitem"
            >
              {/* Bottle skeleton */}
              <div className="relative aspect-[4/5] w-full max-w-xs mx-auto skeleton-image animate-pulse" style={{ maxHeight: "520px" }} />

              {/* Info skeleton */}
              <div className="mt-3 space-y-2 text-center">
                <div className="skeleton-title w-3/4 mx-auto" />
                <div className="skeleton-text-short w-1/2 mx-auto" />
                <div className="flex items-center justify-center gap-1">
                  <div className="skeleton h-4 w-6 rounded" />
                  <div className="skeleton h-4 w-16 rounded" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ))}

      {/* Extra shelf for completeness */}
      <motion.div
        key="shelf-extra"
        className="perfume-shelf"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(1, 1fr)",
          gap: "1.5rem",
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 200,
          delay: shelfCount * 0.1,
        }}
        role="list"
        aria-label="Prateleira extra (carregando)"
      >
        {Array.from({ length: itemsPerShelf }, (_, itemIndex) => (
          <motion.div
            key={`shelf-extra-item-${itemIndex}`}
            className="shelf-item"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 200,
              delay: shelfCount * 0.1 + itemIndex * 0.06,
            }}
            role="listitem"
          >
            <div className="relative aspect-[4/5] w-full max-w-xs mx-auto skeleton-image animate-pulse" style={{ maxHeight: "520px" }} />
            <div className="mt-3 space-y-2 text-center">
              <div className="skeleton-title w-3/4 mx-auto" />
              <div className="skeleton-text-short w-1/2 mx-auto" />
              <div className="flex items-center justify-center gap-1">
                <div className="skeleton h-4 w-6 rounded" />
                <div className="skeleton h-4 w-16 rounded" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}