"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { DESKTOP_POINTER, useMediaQuery } from "@/lib/useMediaQuery";

// Tilts its content a few degrees toward the pointer, like a card held in the hand.
// It writes to motion values, which update the transform directly and never
// re-render React, so it stays smooth. Only runs on desktop with a mouse.
export function Tilt({ children, className = "", max = 6 }: { children: React.ReactNode; className?: string; max?: number }) {
  const enabled = useMediaQuery(DESKTOP_POINTER);
  const reduced = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });

  if (!enabled || reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - box.left) / box.width - 0.5; // -0.5 (left) to 0.5 (right)
        const py = (e.clientY - box.top) / box.height - 0.5;
        rotateY.set(px * max * 2);
        rotateX.set(-py * max * 2);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
