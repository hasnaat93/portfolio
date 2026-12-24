"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ScrollTrigger } from "@/lib/gsap";
import { useStageMode } from "./stage-mode";
import { stageState, type StageSlot } from "./stage-state";

const StageCanvas = dynamic(() => import("./StageCanvas"), { ssr: false });

/** Scroll ranges that drive the sculpture. Each maps an element's travel to a 0..1 value in stageState. */
const RANGES = [
  { key: "hero", trigger: "#top", start: "top top", end: "bottom top" },
  { key: "about", trigger: "#about", start: "top top", end: "bottom top" },
  { key: "layers", trigger: "#layers", start: "top top", end: "bottom bottom" },
  { key: "contact", trigger: "#contact", start: "top 85%", end: "top 10%" },
] as const;

/** Holds the canvas while it moves between slots. Lives outside the page until a slot claims it. */
const host = typeof document === "undefined" ? null : document.createElement("div");
if (host) host.className = "stage-host";

/** Fades the canvas in once it has something to show. */
const reveal = () => host?.setAttribute("data-ready", "");

/** Distance from an element to the top of its section, ignoring transforms, so running animations don't matter. */
function topInSection(element: HTMLElement) {
  const section = element.closest("section");
  let top = 0;
  let node: Element | null = element;
  while (node instanceof HTMLElement && node !== section) {
    top += node.offsetTop;
    node = node.offsetParent;
  }
  return top;
}

/**
 * Owns the page's only WebGL canvas.
 *
 * The canvas lives in a detached element that gets moved into whichever [data-stage-slot] is on screen,
 * so the hero and the contact section share one context. When neither is visible, rendering stops.
 */
export function Stage() {
  const mode = useStageMode();
  const [running, setRunning] = useState(false);
  const live = mode === "high" || mode === "low";

  useEffect(() => {
    if (!mode) return;
    document.documentElement.dataset.stage = live ? "live" : "still";
    ScrollTrigger.refresh();
  }, [mode, live]);

  useEffect(() => {
    if (!host || !live) return;
    const visible = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) visible.add(target as HTMLElement);
          else visible.delete(target as HTMLElement);
        }
        const [slot] = visible;
        if (slot) {
          if (host.parentElement !== slot) slot.appendChild(host);
          stageState.slot = slot.dataset.stageSlot as StageSlot;
        }
        setRunning(Boolean(slot));
      },
      { rootMargin: "15% 0px" },
    );
    document.querySelectorAll("[data-stage-slot]").forEach((slot) => observer.observe(slot));
    return () => {
      observer.disconnect();
      host.remove();
    };
  }, [live]);

  useEffect(() => {
    if (!live) return;
    const triggers = RANGES.map(({ key, trigger, start, end }) => {
      const sync = (self: ScrollTrigger) => {
        stageState[key] = self.progress;
      };
      return ScrollTrigger.create({ trigger, start, end, onUpdate: sync, onRefresh: sync });
    });

    // Both scenes are composed around the copy, which moves with font size and viewport.
    const measure = () => {
      const name = document.querySelector<HTMLElement>("#top h1");
      const button = document.querySelector<HTMLElement>("#contact-button");
      if (name) stageState.nameTop = topInSection(name);
      if (button) stageState.buttonBottom = topInSection(button) + button.offsetHeight;
    };
    measure();
    const resize = new ResizeObserver(measure);
    // The titles too, because they can change height without changing the height of a full-screen section.
    document.querySelectorAll("#top, #top h1, #contact, #contact-title").forEach((element) => resize.observe(element));

    // Touch devices have no hover, so the sculpture sways gently on its own instead.
    stageState.sway = matchMedia("(pointer: coarse)").matches;
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      stageState.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      stageState.pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      triggers.forEach((trigger) => trigger.kill());
      resize.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [live]);

  if (!host || !live) return null;
  return createPortal(<StageCanvas quality={mode} running={running} onReady={reveal} />, host);
}
