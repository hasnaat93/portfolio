"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const SPRING = { stiffness: 260, damping: 22, mass: 0.6 };
/** Furthest a control leans, in pixels. The same for every width, so wide ones don't drift into their neighbours. */
const REACH = 6;

/** Nothing with the cursor in the middle of a side, the full reach at its ends and beyond. */
const lean = (cursor: number, start: number, length: number) =>
  Math.max(-1, Math.min(1, ((cursor - start) / length) * 2 - 1)) * REACH;

/** Lets a control lean toward the cursor by a few pixels. Mouse only, and off when motion is reduced. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(lean(event.clientX, box.left, box.width));
    y.set(lean(event.clientY, box.top, box.height));
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div className={className} style={{ x, y }} onPointerMove={follow} onPointerLeave={release}>
      {children}
    </motion.div>
  );
}
