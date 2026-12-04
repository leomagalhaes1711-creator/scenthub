"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import PerfumeImage from "@/components/perfume/perfume-image";
import type { Perfume } from "@/types/perfume";

interface PerfumeBottleProps extends Omit<HTMLMotionProps<"div">, "children"> {
  perfume: Perfume;
  priority?: boolean;
  index?: number;
}

/**
 * Interactive perfume bottle with 3D hover effects and stagger animation
 * - Scale on hover (1.05) with subtle rotation
 * - Shadow elevation on hover
 * - Staggered entrance animation based on index
 * - Uses existing PerfumeImage for image/SVG rendering
 */
export default function PerfumeBottle({
  perfume,
  priority = false,
  index = 0,
  className = "",
  style,
  ...props
}: PerfumeBottleProps) {
  return (
    <motion.div
      className={`relative aspect-[4/5] w-full max-w-xs mx-auto ${className}`}
      style={{ maxHeight: "520px", ...style }}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        damping: 25,
        stiffness: 200,
        delay: Math.min(index * 0.06, 1.2),
      }}
      whileHover={{
        scale: 1.05,
        rotateY: 2,
        rotateX: -2,
        z: 50,
        transition: {
          type: "spring",
          damping: 20,
          stiffness: 300,
          duration: 0.3,
        },
      }}
      whileTap={{ scale: 1.02 }}
      {...props}
      role="img"
      aria-label={perfume.name}
    >
      <PerfumeImage perfume={perfume} priority={priority} />
    </motion.div>
  );
}