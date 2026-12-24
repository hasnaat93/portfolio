"use client";

import { useEffect, useState } from "react";
import { axis, roles } from "@/content/experience";

const span = axis.end - axis.start;
const fraction = (year: number) => (year - axis.start) / span;
const years = Array.from({ length: span }, (_, i) => axis.start + i);

/**
 * The three roles drawn to scale on one time axis, which shows what a list can't: two of them run in parallel.
 * Vertical and sticky beside the roles on wide screens, horizontal above them on narrow ones.
 */
export function TimeAxis() {
  const [active, setActive] = useState(roles[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive((target as HTMLElement).dataset.role!);
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("[data-role]").forEach((role) => observer.observe(role));
    return () => observer.disconnect();
  }, []);

  return (
    // Everything drawn here is also written out in the list beside it.
    <div aria-hidden className="axis">
      {years.map((year) => (
        <div key={year} className="axis-year" style={{ "--at": fraction(year) } as React.CSSProperties}>
          <span>{year}</span>
        </div>
      ))}
      <div className="axis-year axis-now" style={{ "--at": 1 } as React.CSSProperties}>
        <span>Now</span>
      </div>
      <div className="axis-lanes">
        {roles.map((role) => (
          <div key={role.id} className="axis-lane">
            <div
              className="axis-bar"
              data-active={active === role.id || undefined}
              data-ongoing={role.end === null || undefined}
              style={{ "--from": fraction(role.start), "--to": role.end === null ? 1 : fraction(role.end) } as React.CSSProperties}
            >
              <div className="axis-fill" />
              <span>{role.short}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
