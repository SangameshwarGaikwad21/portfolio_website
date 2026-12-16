"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/lib/ThemeToggle";

const NAVIGATION = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
] as const;

const CONTACT_ID = "contact";

const SECTION_IDS: string[] = [...NAVIGATION.map((item) => item.id), CONTACT_ID];

// Space kept above a section so the floating bar never covers its heading.
const SCROLL_OFFSET = 96;

type Indicator = { left: number; width: number };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [indicator, setIndicator] = useState<Indicator | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // One scroll listener drives everything: bar size, progress line and active link.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(y > 50);

      // The progress line is written straight to the DOM, so scrolling
      // does not re-render the whole navbar on every frame.
      if (progressRef.current) {
        const progress = max > 0 ? Math.min(y / max, 1) : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      // Active section = the last one whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let current = SECTION_IDS[0] ?? "home";

      for (const id of SECTION_IDS) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) {
          current = id;
        }
      }

      // A short last section can never reach that line, so the page bottom counts as it.
      const last = SECTION_IDS[SECTION_IDS.length - 1];
      if (last && max > 0 && max - y < 2 && document.getElementById(last)) {
        current = last;
      }

      setActiveId(current);
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  // Sliding underline: measure the active desktop link and move one bar to it.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const link = linkRefs.current[activeId];

      // No link for this section (Contact) or the desktop list is hidden.
      if (!link || link.offsetWidth === 0) {
        setIndicator(null);
        return;
      }

      setIndicator({
        left: link.offsetLeft + 12,
        width: link.offsetWidth - 24,
      });
    };

    measure();

    // Re-measure when fonts load or the layout changes.
    const observer = new ResizeObserver(measure);
    observer.observe(list);

    return () => observer.disconnect();
  }, [activeId]);

  // Mobile menu: Escape, outside tap, resize to desktop, and scroll locking.
  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  // Scroll to a section, leaving room for the bar and keeping the URL shareable.
  const scrollToSection = useCallback((id: string) => {
    const section = document.getElementById(id);

    // Release the scroll lock first, or the page cannot move while the menu closes.
    document.body.style.overflow = "";
    setMenuOpen(false);

    if (!section) return;

    const top =
      id === "home"
        ? 0
        : section.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: Math.max(top, 0),
      behavior: reduceMotion ? "auto" : "smooth",
    });

    window.history.replaceState(
      null,
      "",
      id === "home" ? window.location.pathname : `#${id}`
    );
  }, []);

  // Handle logo click
  const handleLogoClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (window.location.pathname === "/") {
        event.preventDefault();
        scrollToSection("home");
      }
    },
    [scrollToSection]
  );

  const contactActive = activeId === CONTACT_ID;

  const linkBase =
    "group relative rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5 sm:px-4">
      <nav
        ref={navRef}
        aria-label="Primary"
        className={`relative w-full overflow-hidden rounded-3xl border border-border/70 bg-background/80 backdrop-blur-xl transition-[max-width,padding,background-color,box-shadow] duration-500 ease-out motion-reduce:transition-none ${
          scrolled || menuOpen
            ? "max-w-6xl px-4 py-2.5 shadow-xl shadow-black/10 sm:px-5"
            : "max-w-7xl px-4 py-4 sm:px-6"
        }`}
      >
        <div className="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
          {/* Logo */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex w-fit items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Sangam — back to top"
          >
            <span
              aria-hidden="true"
              className={`rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 transition-all duration-500 motion-reduce:transition-none ${
                scrolled ? "h-8 w-8" : "h-10 w-10"
              }`}
            />

            <span
              className={`font-bold tracking-tight text-foreground transition-all duration-500 motion-reduce:transition-none ${
                scrolled ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
              }`}
            >
              Sangam
            </span>
          </Link>

          {/* Desktop navigation */}
          <ul
            ref={listRef}
            className="relative hidden items-center gap-2 md:flex lg:gap-4"
          >
            {NAVIGATION.map((item) => {
              const isActive = activeId === item.id;

              return (
                <li key={item.id}>
                  <button
                    ref={(node) => {
                      linkRefs.current[item.id] = node;
                    }}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`${linkBase} px-3 py-2 text-base lg:text-lg ${
                      isActive ? "font-semibold text-foreground" : ""
                    }`}
                  >
                    {item.name}

                    {/* Hover hint on links that are not the current one */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-foreground/25 transition-transform duration-300 motion-reduce:transition-none ${
                        isActive ? "" : "group-hover:scale-x-100"
                      }`}
                    />
                  </button>
                </li>
              );
            })}

            {/* One underline that slides between links */}
            <li
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-[transform,width,opacity] duration-300 ease-out motion-reduce:transition-none ${
                indicator ? "opacity-100" : "opacity-0"
              }`}
              style={
                indicator
                  ? {
                      width: indicator.width,
                      transform: `translateX(${indicator.left}px)`,
                    }
                  : undefined
              }
            />
          </ul>

          {/* Desktop actions */}
          <div className="hidden items-center justify-end gap-3 md:flex">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => scrollToSection(CONTACT_ID)}
              aria-current={contactActive ? "location" : undefined}
              className={`rounded-2xl font-semibold shadow-lg transition-all duration-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none ${
                contactActive
                  ? "bg-violet-600 text-white shadow-violet-600/30"
                  : "bg-foreground text-background shadow-black/10 hover:bg-violet-600 hover:text-white"
              } ${
                scrolled ? "px-4 py-2 text-sm" : "px-6 py-2.5 text-sm lg:text-base"
              }`}
            >
              Contact me
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-xl text-foreground transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 md:hidden"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden ${
            menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="flex flex-col gap-1 pb-2 pt-4">
              {NAVIGATION.map((item) => {
                const isActive = activeId === item.id;

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                        isActive
                          ? "bg-violet-500/10 font-semibold text-violet-600 dark:text-violet-400"
                          : "text-foreground hover:bg-accent"
                      }`}
                    >
                      {item.name}

                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Mobile theme toggle */}
            <div className="mt-3 flex items-center justify-between border-t border-border px-4 pt-3">
              <span className="text-sm font-medium text-muted-foreground">
                Appearance
              </span>

              <ThemeToggle />
            </div>

            {/* Mobile contact button */}
            <button
              type="button"
              onClick={() => scrollToSection(CONTACT_ID)}
              aria-current={contactActive ? "location" : undefined}
              className={`mb-1 mt-3 w-full rounded-2xl px-6 py-3 font-semibold transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                contactActive
                  ? "bg-violet-600 text-white"
                  : "bg-foreground text-background hover:bg-violet-600 hover:text-white"
              }`}
            >
              Contact me
            </button>
          </div>
        </div>

        {/* Scroll progress indicator */}
        <span
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-violet-500 to-cyan-400"
          style={{ transform: "scaleX(0)" }}
        />
      </nav>
    </header>
  );
}