"use client";

import { motion } from "framer-motion";

interface RecordWallSkeletonProps {
  /** Number of shelves (rows) to show */
  shelfCount?: number;
  /** Number of records per shelf */
  itemsPerShelf?: number;
  /** Record diameter in pixels */
  recordSize?: number;
}

/**
 * Loading skeleton for Record Wall
 * - Vinyl-shaped placeholders with shimmer
 * - Staggered animation per shelf and per record
 * - Matches final layout responsively
 */
export default function RecordWallSkeleton({
  shelfCount = 3,
  itemsPerShelf = 5,
  recordSize = 280,
}: RecordWallSkeletonProps) {
  const radius = recordSize / 2;
  const labelRadius = radius * 0.28;

  // Shimmer animation keyframes (handled via CSS in globals.css)
  // We use the existing `skeleton` utility class which has pulse animation

  return (
    <div
      className="record-wall-skeleton space-y-12"
      role="status"
      aria-label="A carregar parede de discos"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "3rem",
      }}
    >
      {Array.from({ length: shelfCount }, (_, shelfIndex) => (
        <motion.div
          key={`shelf-${shelfIndex}`}
          className="record-shelf"
          role="list"
          aria-label={`Prateleira ${shelfIndex + 1} (carregando)`}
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
        >
          {Array.from({ length: itemsPerShelf }, (_, itemIndex) => (
            <motion.div
              key={`shelf-${shelfIndex}-item-${itemIndex}`}
              className="record-shelf-item"
              role="listitem"
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: "spring",
                damping: 22,
                stiffness: 180,
                delay: shelfIndex * 0.1 + itemIndex * 0.06,
              }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              {/* Vinyl record skeleton */}
              <div
                className="record-skeleton relative"
                style={{
                  width: recordSize,
                  height: recordSize,
                  maxWidth: "100%",
                }}
                aria-hidden="true"
              >
                {/* Outer glow/shimmer ring */}
                <motion.div
                  className="skeleton"
                  style={{
                    position: "absolute",
                    inset: "-4px",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(90deg, var(--color-border) 25%, var(--color-warm-gray) 50%, var(--color-border) 75%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 1.5s infinite linear",
                    opacity: 0.4,
                    zIndex: -1,
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ delay: shelfIndex * 0.1 + itemIndex * 0.06 + 0.1 }}
                />

                {/* Vinyl base */}
                <div
                  className="skeleton"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle at 50% 50%, var(--color-border) 0%, var(--color-warm-gray) 70%, var(--color-border) 100%)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Groove lines shimmer */}
                  <div
                    className="skeleton"
                    style={{
                      position: "absolute",
                      inset: "12%",
                      borderRadius: "50%",
                      background: `
                        repeating-radial-gradient(
                          circle at 50% 50%,
                          transparent,
                          transparent 2px,
                          rgba(0,0,0,0.03) 2px,
                          rgba(0,0,0,0.03) 4px
                        ),
                        linear-gradient(90deg, var(--color-border) 25%, var(--color-warm-gray) 50%, var(--color-border) 75%)
                      `,
                      backgroundSize: "auto, 200% 100%",
                      animation: "shimmer 2s infinite linear",
                      opacity: 0.3,
                    }}
                  />

                  {/* Center label area */}
                  <div
                    className="skeleton"
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      width: `${labelRadius * 2}px`,
                      height: `${labelRadius * 2}px`,
                      transform: "translate(-50%, -50%)",
                      borderRadius: "50%",
                      background:
                        "linear-gradient(90deg, var(--color-border) 25%, var(--color-warm-gray) 50%, var(--color-border) 75%)",
                      backgroundSize: "200% 100%",
                      animation: "shimmer 1.5s infinite linear reverse",
                    }}
                  />

                  {/* Center hole */}
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      width: `${radius * 0.12}px`,
                      height: `${radius * 0.12}px`,
                      transform: "translate(-50%, -50%)",
                      borderRadius: "50%",
                      background: "var(--color-black-soft)",
                    }}
                  />
                </div>
              </div>

              {/* Info skeleton below record */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", width: "100%" }}>
                {/* Name skeleton */}
                <div
                  className="skeleton"
                  style={{
                    width: "70%",
                    maxWidth: recordSize * 0.9,
                    height: "1.25rem",
                    borderRadius: "var(--radius-sm)",
                  }}
                />
                {/* Brand skeleton */}
                <div
                  className="skeleton"
                  style={{
                    width: "50%",
                    maxWidth: recordSize * 0.7,
                    height: "0.875rem",
                    borderRadius: "var(--radius-sm)",
                  }}
                />
                {/* Rating skeleton */}
                <div
                  className="skeleton"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.375rem",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "var(--radius-full)",
                  }}
                >
                  <div className="skeleton" style={{ width: "1.5rem", height: "0.875rem", borderRadius: "var(--radius-sm)" }} />
                  <div className="skeleton" style={{ width: "2.5rem", height: "0.875rem", borderRadius: "var(--radius-sm)" }} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ))}

      {/* Extra shelf for completeness */}
      <motion.div
        key="shelf-extra"
        className="record-shelf"
        role="list"
        aria-label="Prateleira extra (carregando)"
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
      >
        {Array.from({ length: itemsPerShelf }, (_, itemIndex) => (
          <motion.div
            key={`shelf-extra-item-${itemIndex}`}
            className="record-shelf-item"
            role="listitem"
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              damping: 22,
              stiffness: 180,
              delay: shelfCount * 0.1 + itemIndex * 0.06,
            }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <div
              className="record-skeleton relative"
              style={{
                width: recordSize,
                height: recordSize,
                maxWidth: "100%",
              }}
              aria-hidden="true"
            >
              <motion.div
                className="skeleton"
                style={{
                  position: "absolute",
                  inset: "-4px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(90deg, var(--color-border) 25%, var(--color-warm-gray) 50%, var(--color-border) 75%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 1.5s infinite linear",
                  opacity: 0.4,
                  zIndex: -1,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: shelfCount * 0.1 + itemIndex * 0.06 + 0.1 }}
              />
              <div
                className="skeleton"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle at 50% 50%, var(--color-border) 0%, var(--color-warm-gray) 70%, var(--color-border) 100%)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  className="skeleton"
                  style={{
                    position: "absolute",
                    inset: "12%",
                    borderRadius: "50%",
                    background: `
                      repeating-radial-gradient(
                        circle at 50% 50%,
                        transparent,
                        transparent 2px,
                        rgba(0,0,0,0.03) 2px,
                        rgba(0,0,0,0.03) 4px
                      ),
                      linear-gradient(90deg, var(--color-border) 25%, var(--color-warm-gray) 50%, var(--color-border) 75%)
                    `,
                    backgroundSize: "auto, 200% 100%",
                    animation: "shimmer 2s infinite linear",
                    opacity: 0.3,
                  }}
                />
                <div
                  className="skeleton"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: `${labelRadius * 2}px`,
                    height: `${labelRadius * 2}px`,
                    transform: "translate(-50%, -50%)",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(90deg, var(--color-border) 25%, var(--color-warm-gray) 50%, var(--color-border) 75%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 1.5s infinite linear reverse",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: `${radius * 0.12}px`,
                    height: `${radius * 0.12}px`,
                    transform: "translate(-50%, -50%)",
                    borderRadius: "50%",
                    background: "var(--color-black-soft)",
                  }}
                />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", width: "100%" }}>
              <div className="skeleton" style={{ width: "70%", maxWidth: recordSize * 0.9, height: "1.25rem", borderRadius: "var(--radius-sm)" }} />
              <div className="skeleton" style={{ width: "50%", maxWidth: recordSize * 0.7, height: "0.875rem", borderRadius: "var(--radius-sm)" }} />
              <div className="skeleton" style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", padding: "0.25rem 0.75rem", borderRadius: "var(--radius-full)" }}>
                <div className="skeleton" style={{ width: "1.5rem", height: "0.875rem", borderRadius: "var(--radius-sm)" }} />
                <div className="skeleton" style={{ width: "2.5rem", height: "0.875rem", borderRadius: "var(--radius-sm)" }} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .record-shelf {
          @media (min-width: 480px) { grid-template-columns: repeat(2, 1fr); }
          @media (min-width: 768px) { grid-template-columns: repeat(3, 1fr); }
          @media (min-width: 1024px) { grid-template-columns: repeat(4, 1fr); }
          @media (min-width: 1280px) { grid-template-columns: repeat(5, 1fr); }
        }
      `}</style>
    </div>
  );
}