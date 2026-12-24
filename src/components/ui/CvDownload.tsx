"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { cvs, defaultCv } from "@/content/profile";
import { Chevron, Download } from "./icons";

type Props = {
  /** Which side of the button the list of versions opens toward. */
  opens?: "up" | "down";
  className?: string;
};

/**
 * One click on the label downloads the default CV.
 * The chevron opens both versions for anyone who wants the other one. Phones drop the chevron to keep both
 * hero buttons on one row; the contact section lists every version there.
 */
export function CvDownload({ opens = "up", className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className={`relative inline-flex ${className}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="flex min-h-13 w-full items-stretch rounded-full border border-line-strong bg-ink/45 text-[1.0625rem] font-medium tracking-[-0.01em] backdrop-blur-md transition-colors duration-300 ease-out-soft hover:border-frost/60">
        <a
          href={defaultCv.href}
          download={defaultCv.fileName}
          className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full py-2 whitespace-nowrap transition-colors duration-300 hover:bg-plate-high/70 max-sm:px-4 max-sm:text-[0.9375rem] sm:rounded-r-none sm:pr-4 sm:pl-6"
        >
          <Download className="shrink-0 max-sm:hidden" />
          Download My CV
        </a>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          aria-label="Choose a CV version"
          onClick={() => setOpen((value) => !value)}
          className="grid w-12 place-items-center rounded-r-full border-l max-sm:hidden border-line-strong pr-1 transition-colors duration-300 hover:bg-plate-high/70"
        >
          <Chevron className={`transition-transform duration-300 ease-out-soft ${open !== (opens === "up") ? "rotate-180" : ""}`} />
        </button>
      </div>

      <div id={listId} className={`absolute right-0 z-30 w-max min-w-full ${opens === "up" ? "bottom-full pb-2.5" : "top-full pt-2.5"}`}>
        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: opens === "up" ? 8 : -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: opens === "up" ? 4 : -4, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden rounded-2xl border border-line-strong bg-plate/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl"
            >
              {cvs.map((cv) => (
                <li key={cv.id}>
                  <a
                    href={cv.href}
                    download={cv.fileName}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-between gap-6 rounded-xl px-4 transition-colors duration-200 hover:bg-plate-high"
                  >
                    <span>{cv.label}</span>
                    <span className="text-haze">PDF</span>
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
