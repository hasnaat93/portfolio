"use client";

import { useEffect, useRef } from "react";
import { activeLayer, OPEN_END } from "@/components/stage/model/pose";
import { useStageMode } from "@/components/stage/stage-mode";
import { stageState } from "@/components/stage/stage-state";
import { Still } from "@/components/ui/Still";
import { layers } from "@/content/about";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * The exploded view. While the section is pinned, scrolling splits the sculpture into tiers and steps
 * through them from storage up to agents.
 *
 * The labels lead and the 3D follows: their measured positions are passed to the sculpture, which lines each
 * tier up with its label. In return it reports where each plate ends, so the leader lines meet the metal.
 */
export function LayerDiagram() {
  const mode = useStageMode();
  const live = mode === "high" || mode === "low";
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const diagram = root.current;
    const items = list.current ? ([...list.current.children] as HTMLElement[]) : [];
    if (!live || !diagram || !items.length) return;
    diagram.dataset.armed = "";

    const measure = () => {
      const top = list.current!.parentElement!.getBoundingClientRect().top;
      stageState.labelCentres = items.map((item) => {
        const box = item.getBoundingClientRect();
        return box.top - top + box.height / 2;
      });
    };

    const step = (progress: number) => {
      const active = activeLayer(progress);
      items.forEach((item, index) => {
        const layer = items.length - 1 - index; // the list runs top to bottom, the story bottom to top
        item.toggleAttribute("data-shown", progress > OPEN_END * (0.45 + layer * 0.11));
        item.toggleAttribute("data-active", layer === active);
      });
    };

    const lefts: number[] = [];
    const measureLefts = () => items.forEach((item, i) => (lefts[i] = item.getBoundingClientRect().left));
    const drawn = new Array<number>(items.length).fill(-1);
    stageState.onLayerEdges = (edges) => {
      edges.forEach((edge, i) => {
        const reach = Math.max(0, Math.round(lefts[i] - edge - 10));
        if (reach === drawn[i]) return;
        drawn[i] = reach;
        items[i].style.setProperty("--reach", `${reach}px`);
      });
    };

    const refresh = () => {
      measure();
      measureLefts();
    };
    refresh();
    const observer = new ResizeObserver(refresh);
    observer.observe(list.current!);

    const trigger = ScrollTrigger.create({
      trigger: "#layers",
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => step(self.progress),
      onRefresh: (self) => step(self.progress),
    });
    step(trigger.progress);

    return () => {
      trigger.kill();
      observer.disconnect();
      stageState.onLayerEdges = null;
      stageState.labelCentres = [];
      delete diagram.dataset.armed;
    };
  }, [live]);

  return (
    <div ref={root} className="layers relative">
      {/* The stretch of scrolling that drives the scene. */}
      <div id="layers" className="layers-track" />
      <div className="layers-view edge">
        <Still
          name="open"
          alt="The sculpture split into four tiers of notched metal discs around a lit core."
          width={1000}
          height={1400}
          sizes="(min-width: 48rem) 42vw, 80vw"
          className="layers-still"
        />
        <ul ref={list} className="layers-list">
          {layers.map(({ id, name, detail }) => (
            <li key={id} className="layer">
              <h3 className="type-heading">{name}</h3>
              <p className="mt-1 max-w-[24rem] text-sm/[1.45] text-pretty sm:text-[0.9375rem]/[1.45] md:mt-1.5 md:text-base/[1.45]">{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
