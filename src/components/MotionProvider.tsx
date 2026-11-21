"use client";

import { MotionConfig } from "motion/react";

// Wraps the whole site. reducedMotion="user" means: if the visitor's device is
// set to reduce motion, Motion skips movement and keeps only gentle fades.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
