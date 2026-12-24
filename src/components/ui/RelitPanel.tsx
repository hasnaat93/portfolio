"use client";

import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { lerp } from "@/lib/math";

/** Where the lamp hangs when nobody is moving it, as a fraction of the panel from its top left. */
const REST = { x: 0.4, y: 0.3 };
const SPRING = { stiffness: 90, damping: 22, mass: 0.7 };

type Props = {
  /** Folder in /public/renders that holds key.webp, kick.webp and glow.webp. */
  render: string;
  alt: string;
  sizes: string;
  className?: string;
  visualClassName?: string;
  children: ReactNode;
};

/**
 * A panel with a rendered image that can be relit.
 *
 * Each image was path traced three times with a different light on: a white studio light, coloured side lights,
 * and only the parts that glow. Light adds up, so blending the three with "screen" and changing how strong each
 * one is moves the lighting for real. The lamp follows the mouse, or scrolling on touch screens, and the lights
 * switch on one after another when the panel first comes into view.
 */
export function RelitPanel({ render, alt, sizes, className = "", visualClassName = "", children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // A margin and not an amount, because on phones a panel can be taller than the screen.
  const seen = useInView(root, { once: true, margin: "0px 0px -25% 0px" });

  const x = useSpring(REST.x, SPRING);
  const y = useSpring(REST.y, SPRING);
  const keyPower = useMotionValue(1);
  const kickPower = useMotionValue(1);
  const glowPower = useMotionValue(1);

  const key = useTransform(() => keyPower.get() * lerp(1, 0.38, x.get()));
  const kick = useTransform(() => kickPower.get() * lerp(0.3, 1, x.get()));
  const glow = useTransform(() => glowPower.get() * lerp(1, 0.62, y.get()));
  const shiftX = useTransform(() => (REST.x - x.get()) * 22);
  const shiftY = useTransform(() => (REST.y - y.get()) * 16);

  useEffect(() => {
    if (reduced) return;
    const powers = [keyPower, kickPower, glowPower];
    if (!seen) {
      powers.forEach((power) => power.set(0));
      return;
    }
    const lights = powers.map((power, i) => animate(power, 1, { duration: 1.1 + i * 0.4, delay: 0.1 + i * 0.3, ease: "easeInOut" }));
    return () => lights.forEach((light) => light.stop());
  }, [seen, reduced, keyPower, kickPower, glowPower]);

  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!reduced && matchMedia("(hover: none)").matches) x.set(progress);
  });

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width);
    y.set((event.clientY - box.top) / box.height);
  };
  const release = () => {
    x.set(REST.x);
    y.set(REST.y);
  };

  const passes = [
    { id: "key", opacity: key },
    { id: "kick", opacity: kick },
    { id: "glow", opacity: glow },
  ];

  return (
    <div ref={root} className={className} onPointerMove={follow} onPointerLeave={release}>
      <motion.div className={`relit ${visualClassName}`} style={{ x: shiftX, y: shiftY }}>
        {passes.map(({ id, opacity }) => (
          <motion.div key={id} className="relit-pass" style={{ opacity }}>
            <Image src={`/renders/${render}/${id}.webp`} alt={id === "key" ? alt : ""} fill sizes={sizes} quality={85} />
          </motion.div>
        ))}
      </motion.div>
      {children}
    </div>
  );
}
