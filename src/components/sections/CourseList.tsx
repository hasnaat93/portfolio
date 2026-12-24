"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { ArrowOut, Check } from "@/components/ui/icons";
import type { Course } from "@/content/credentials";

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

/**
 * The courses as a list, each linking to its public verification page.
 * On wide screens the badge of the course you point at appears beside the list. Small screens show a thumbnail per row.
 */
export function CourseList({ courses }: { courses: readonly Course[] }) {
  const [shown, setShown] = useState(() => courses.find(({ badge }) => badge)!);

  return (
    <div className="mt-10 grid gap-x-16 md:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] xl:gap-x-24">
      <ul className="border-b border-line">
        {courses.map((course) => {
          const { title, issued, verifyUrl, badge } = course;
          const row = "flex min-h-18 items-center gap-4 border-t border-line py-3.5 md:gap-6";
          const text = (
            <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-6">
              <span className="text-lg font-medium tracking-[-0.012em] md:text-xl">{title}</span>
              {issued && <time dateTime={issued} className="text-mist">{formatDate(issued)}</time>}
            </span>
          );

          if (!verifyUrl || !badge) {
            return (
              <li key={title} className={row}>
                <span className="grid aspect-3/2 w-18 shrink-0 place-items-center rounded-md border border-line text-haze lg:hidden">
                  <Check />
                </span>
                {text}
                <span className="flex w-24 items-center justify-end gap-1.5 text-mist max-sm:hidden">Completed</span>
              </li>
            );
          }
          return (
            <li key={title} onPointerEnter={() => setShown(course)}>
              <a
                href={verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onFocus={() => setShown(course)}
                className={`${row} group rounded-[2px] transition-colors duration-300 lg:data-[shown=true]:text-frost`}
                data-shown={shown === course}
              >
                <Image src={badge} alt="" width={144} height={98} className="w-18 shrink-0 rounded-md lg:hidden" />
                {text}
                <span className="flex items-center justify-end gap-1 text-mist transition-colors duration-300 group-hover:text-volt sm:w-24">
                  <span className="max-sm:sr-only">Verify</span>
                  <span className="sr-only"> this badge (opens in a new tab)</span>
                  <ArrowOut className="transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="relative max-lg:hidden">
        <div className="sticky top-[calc(var(--header)+3rem)] aspect-960/653">
          <AnimatePresence initial={false}>
            <motion.div
              key={shown.title}
              initial={{ opacity: 0, y: 18, rotate: 1.5, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 overflow-hidden rounded-xl shadow-2xl shadow-black/70"
            >
              <Image
                src={shown.badge!}
                alt={`Completion badge for ${shown.title}, presented to Hasnat Ahmed`}
                fill
                sizes="25rem"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
