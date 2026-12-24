"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { StackGlyph } from "@/components/ui/StackGlyph";
import { cvs, defaultCv, navigation, profile } from "@/content/profile";
import { getSmoothScroll } from "@/lib/smooth-scroll";

/** Which section is crossing the middle of the screen, and whether the hero name is still visible. */
function useScrollState() {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [pastName, setPastName] = useState(false);

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => section !== null);
    const crossing = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(`#${target.id}`);
          else setActive((current) => (current === `#${target.id}` ? null : current));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((section) => crossing.observe(section));

    const name = document.querySelector("#top h1");
    const nameWatch = new IntersectionObserver(([entry]) => setPastName(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    if (name) nameWatch.observe(name);

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      crossing.disconnect();
      nameWatch.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return { active, scrolled, pastName };
}

export function Header() {
  const { active, scrolled, pastName } = useScrollState();
  const menu = useRef<HTMLDialogElement>(null);

  const openMenu = () => {
    getSmoothScroll()?.stop();
    menu.current?.showModal();
  };
  const closeMenu = () => menu.current?.close();

  return (
    <>
      <a
        href="#content"
        className="fixed top-3 left-3 z-60 -translate-y-20 rounded-full bg-frost px-5 py-3 font-medium text-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        // The blur is always on. Nothing sits behind the header at first, so it doesn't show, but turning it on later
        // would make the browser compile its shader exactly when the visitor starts to scroll.
        className={`site-header fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 ${
          scrolled ? "border-line bg-ink/80" : "border-transparent"
        }`}
      >
        <div className="edge flex h-(--header) items-center justify-between gap-6">
          <a href="#top" aria-label={`${profile.name}, back to top`} className="-ml-2 flex items-center gap-3 rounded-full p-2">
            <StackGlyph className="h-7 w-6.5" />
            <span
              aria-hidden
              className={`font-medium tracking-[-0.015em] transition-[opacity,translate] duration-500 ease-out-soft ${
                pastName ? "opacity-100" : "-translate-x-2 opacity-0"
              }`}
            >
              {profile.name}
            </span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navigation.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                aria-current={active === href ? "location" : undefined}
                className={`relative rounded-full px-4 py-2.5 text-base transition-colors duration-300 ${
                  active === href ? "text-frost" : "text-mist hover:text-frost"
                }`}
              >
                {active === href && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    className="absolute inset-0 -z-10 rounded-full bg-plate-high/80 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]"
                  />
                )}
                {label}
              </a>
            ))}
            <a
              href={defaultCv.href}
              download={defaultCv.fileName}
              className="ml-3 rounded-full border border-line-strong px-5 py-2.5 text-base transition-colors duration-300 hover:border-frost/60 hover:bg-plate-high/70"
            >
              Download CV
            </a>
          </nav>

          <button
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            className="menu-button -mr-3 grid min-h-12 place-items-center rounded-full px-4 font-medium lg:hidden"
          >
            Menu
          </button>
        </div>
      </header>

      {/* data-lenis-prevent lets the menu scroll by itself on short screens while the page is paused. */}
      <dialog ref={menu} aria-label="Menu" onClose={() => getSmoothScroll()?.start()} data-lenis-prevent className="menu">
        <div className="edge sticky top-0 z-10 flex h-(--header) shrink-0 items-center justify-between bg-ink">
          <StackGlyph className="h-7 w-6.5" />
          <button type="button" onClick={closeMenu} className="-mr-3 grid min-h-12 place-items-center rounded-full px-4 font-medium">
            Close
          </button>
        </div>
        <nav aria-label="Menu" className="edge flex flex-1 flex-col justify-between gap-10 pt-6 pb-10">
          <ul>
            {navigation.map(({ label, href }, i) => (
              <li key={href} className="menu-item border-b border-line" style={{ animationDelay: `${60 + i * 45}ms` }}>
                <a href={href} onClick={closeMenu} className="type-title block py-3 text-[clamp(1.875rem,9vw,2.75rem)]">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="menu-item" style={{ animationDelay: "360ms" }}>
            <p className="text-haze">Download CV</p>
            <ul className="mt-2">
              {cvs.map((cv) => (
                <li key={cv.id}>
                  <a href={cv.href} download={cv.fileName} className="block py-2.5 text-lg">
                    {cv.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </dialog>
    </>
  );
}
