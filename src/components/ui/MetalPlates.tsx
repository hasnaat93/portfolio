"use client";

import { useEffect, useRef, type ReactNode } from "react";

const MAX_TILT = 6;

/**
 * Lights a set of `.plate` elements with one shared lamp.
 *
 * The lamp follows the mouse across the whole set, so each plate shows its own part of the same highlight, the
 * way neighbouring pieces of metal would. The plate under the cursor also tilts. At rest the lamp hangs above
 * the set. It only writes CSS variables, so nothing re-renders.
 */
export function MetalPlates({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const group = root.current;
    if (!group) return;
    const plates = [...group.querySelectorAll<HTMLElement>(".plate")];
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const place = (plate: HTMLElement, x: number, y: number, rx = 0, ry = 0) => {
      plate.style.setProperty("--mx", `${Math.round(x)}px`);
      plate.style.setProperty("--my", `${Math.round(y)}px`);
      plate.style.setProperty("--rx", `${rx}deg`);
      plate.style.setProperty("--ry", `${ry}deg`);
    };

    const rest = () => {
      cancelAnimationFrame(frame);
      const lampX = group.offsetWidth * 0.36;
      // Layout offsets instead of screen positions, because the plates may be mid-animation.
      plates.forEach((plate) => {
        const cell = plate.parentElement!;
        place(plate, lampX - cell.offsetLeft, -40 - cell.offsetTop);
      });
    };

    const light = (x: number, y: number, hovered: Element | null) => {
      // Measure the untransformed parents first, then write, to keep layout work out of the loop.
      const boxes = plates.map((plate) => plate.parentElement!.getBoundingClientRect());
      plates.forEach((plate, i) => {
        const { left, top, width, height } = boxes[i];
        const over = plate === hovered && !still.matches;
        const tiltX = over ? (0.5 - (y - top) / height) * 2 * MAX_TILT : 0;
        const tiltY = over ? ((x - left) / width - 0.5) * 2 * MAX_TILT : 0;
        place(plate, x - left, y - top, tiltX, tiltY);
      });
    };

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const { clientX, clientY } = event;
      const hovered = (event.target as Element).closest(".plate");
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => light(clientX, clientY, hovered));
    };

    rest();
    const resize = new ResizeObserver(rest);
    resize.observe(group);
    group.addEventListener("pointermove", follow);
    group.addEventListener("pointerleave", rest);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      group.removeEventListener("pointermove", follow);
      group.removeEventListener("pointerleave", rest);
    };
  }, []);

  return (
    <div ref={root} className={`relative ${className ?? ""}`}>
      {children}
    </div>
  );
}
