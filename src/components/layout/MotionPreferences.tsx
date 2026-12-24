"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** For visitors who prefer reduced motion, menus, lists and badges fade in place instead of moving. */
export function MotionPreferences({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
