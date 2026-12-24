"use client";

import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { setSmoothScroll } from "@/lib/smooth-scroll";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Site-wide motion, in one place. Sections stay server components and opt in with data-reveal:
 *
 *   lines: a heading that rises line by line from behind a mask
 *   group: children that settle in one after another
 *   rule:  a hairline that draws itself
 *   deal:  a grid of cards dealt out from a single deck
 *   stack: sticky panels that step back as the next one covers them
 *
 * Nothing is hidden in the HTML. Elements are only hidden here, right before they animate, and only if they
 * are still below the fold. With no JavaScript or with reduced motion, everything is simply visible.
 */
export function SiteMotion() {
  useEffect(() => {
    const query = matchMedia(MOTION_OK);
    let stop: (() => void) | null = null;

    const start = () => {
      stop?.();
      stop = null;
      if (!query.matches) return;
      const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.11 });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setSmoothScroll(lenis);
      stop = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        setSmoothScroll(null);
      };
    };

    start();
    query.addEventListener("change", start);
    return () => {
      query.removeEventListener("change", start);
      stop?.();
    };
  }, []);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      const fold = window.innerHeight * 0.92;
      const below = (element: Element) => element.getBoundingClientRect().top > fold;
      const once = (trigger: Element, start = "top 84%") => ({ trigger, start, once: true });

      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').filter(below).forEach((heading) => {
        SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 108,
              duration: 1.15,
              ease: "expo.out",
              stagger: 0.09,
              scrollTrigger: once(heading),
              // Put the original text back, so it wraps normally on resize.
              onComplete: () => split.revert(),
            }),
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="group"]').filter(below).forEach((group) => {
        gsap.from(group.children, {
          y: 26,
          autoAlpha: 0,
          duration: 0.95,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: once(group),
          clearProps: "transform,opacity,visibility",
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="rule"]').filter(below).forEach((rule) => {
        gsap.from(rule, { scaleX: 0, transformOrigin: "left", duration: 1.3, ease: "expo.out", scrollTrigger: once(rule, "top 92%") });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="deal"]').filter(below).forEach((deck) => {
        const cards = [...deck.children] as HTMLElement[];
        const [top] = cards;
        // On phones the same cards stack while scrolling, which needs their real positions.
        if (getComputedStyle(top).position === "sticky") return;
        gsap.set(cards, { zIndex: (i) => cards.length - i });
        gsap.from(cards, {
          x: (_, card) => top.offsetLeft - card.offsetLeft,
          y: (i, card) => top.offsetTop - card.offsetTop + i * 5,
          rotation: (i) => i * 1.4,
          duration: 1.25,
          ease: "expo.inOut",
          stagger: { each: 0.055, from: "end" },
          scrollTrigger: once(deck, "top 62%"),
          onComplete: () => {
            gsap.set(cards, { clearProps: "transform,zIndex" });
            deck.dataset.dealt = "";
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="stack"]').forEach((stack) => {
        const items = [...stack.children] as HTMLElement[];
        if (getComputedStyle(items[0]).position !== "sticky") return;
        items.slice(0, -1).forEach((item, i) => {
          const next = items[i + 1];
          gsap.to(item.firstElementChild, {
            scale: 0.94,
            "--shade": 0.72,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: () => `top ${getComputedStyle(next).top}`, scrub: true },
          });
        });
      });
    });
  });

  return null;
}
