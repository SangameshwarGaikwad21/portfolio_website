
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";

import {
  House,
  UserRound,
  Code2,
  FolderGit2,
  Mail,
  Menu,
  X,
} from "lucide-react";

import ThemeToggle from "@/lib/ThemeToggle";

const NAVIGATION = [
  { name: "Home", id: "home", icon: House },
  { name: "About", id: "about", icon: UserRound },
  { name: "Skills", id: "skills", icon: Code2 },
  { name: "Projects", id: "projects", icon: FolderGit2 },
] as const;

const CONTACT_ID = "contact";

const SECTION_IDS = [
  ...NAVIGATION.map((item) => item.id),
  CONTACT_ID,
];

const SCROLL_OFFSET = 90;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Smooth scroll navigation
  const scrollToSection = useCallback((id: string) => {
    const section = document.getElementById(id);

    setMenuOpen(false);
    document.body.style.overflow = "";

    if (!section) return;

    const top =
      id === "home"
        ? 0
        : section.getBoundingClientRect().top +
          window.scrollY -
          SCROLL_OFFSET;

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
      id === "home"
        ? window.location.pathname
        : `#${id}`
    );
  }, []);

  // Scroll detection and progress
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const y = window.scrollY;
      const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setScrolled(y > 30);

      if (progressRef.current) {
        const progress =
          max > 0 ? Math.min(y / max, 1) : 0;

        progressRef.current.style.transform =
          `scaleX(${progress})`;
      }

      let current = "home";
      const line = window.innerHeight * 0.4;

      for (const id of SECTION_IDS) {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= line
        ) {
          current = id;
        }
      }

      const last = SECTION_IDS[SECTION_IDS.length - 1];

      if (
        last &&
        max > 0 &&
        max - y < 2 &&
        document.getElementById(last)
      ) {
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

    window.addEventListener("scroll", schedule, {
      passive: true,
    });

    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  // Mobile menu behavior
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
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

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.body.style.overflow = "";

      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      document.removeEventListener(
        "pointerdown",
        onPointerDown
      );
    };
  }, [menuOpen]);

  // Logo click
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

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className={`
          relative w-full max-w-5xl
          rounded-2xl border border-border/60
          bg-background/80 backdrop-blur-2xl
          shadow-lg shadow-black/5
          transition-all duration-500
          ${scrolled ? "py-2" : "py-3"}
        `}
      >
        {/* Main Navbar */}
        <div className="flex items-center justify-between px-4 sm:px-6">

          {/* Logo */}
          <Link
            href="/"
            onClick={handleLogoClick}
            aria-label="Sangam - Home"
            className="group flex items-center gap-2.5"
          >
            <span
              className="
                grid h-9 w-9 place-items-center
                rounded-xl
                bg-gradient-to-br from-violet-600 to-cyan-400
                text-lg font-bold text-white
                shadow-md shadow-violet-500/20
                transition-all duration-300
                group-hover:rotate-12 group-hover:scale-110
              "
            >
              S
            </span>

            <span
              className="
                text-lg font-bold tracking-tight
                text-foreground
                transition-colors duration-300
                group-hover:text-violet-500
              "
            >
              Sangam
            </span>
          </Link>

          {/* Desktop Navigation - No Outer Container */}
          <div className="hidden items-center gap-5 md:flex lg:gap-7">

            {NAVIGATION.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-label={item.name}
                  aria-current={
                    isActive ? "location" : undefined
                  }
                  title={item.name}
                  className={`
                    group relative grid h-11 w-11
                    place-items-center rounded-xl
                    transition-all duration-300
                    hover:-translate-y-1
                    active:scale-90
                    ${
                      isActive
                        ? "bg-violet-600 text-white shadow-lg shadow-violet-500/30"
                        : "text-muted-foreground hover:bg-accent hover:text-violet-500"
                    }
                  `}
                >
                  <Icon
                    size={20}
                    strokeWidth={isActive ? 2.5 : 2}
                    className="
                      transition-transform duration-300
                      group-hover:scale-110
                    "
                  />

                  {/* Hover Tooltip */}
                  <span
                    className="
                      pointer-events-none absolute -bottom-10
                      left-1/2 -translate-x-1/2 translate-y-1
                      whitespace-nowrap rounded-lg
                      bg-foreground px-3 py-1.5
                      text-xs font-medium text-background
                      opacity-0 shadow-lg
                      transition-all duration-200
                      group-hover:translate-y-0
                      group-hover:opacity-100
                    "
                  >
                    {item.name}
                  </span>
                </button>
              );
            })}

            {/* Contact */}
            <button
              type="button"
              onClick={() => scrollToSection(CONTACT_ID)}
              aria-label="Contact"
              aria-current={
                contactActive ? "location" : undefined
              }
              title="Contact"
              className={`
                group relative grid h-11 w-11
                place-items-center rounded-xl
                transition-all duration-300
                hover:-translate-y-1 active:scale-90
                ${
                  contactActive
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-500/30"
                    : "text-muted-foreground hover:bg-accent hover:text-violet-500"
                }
              `}
            >
              <Mail
                size={20}
                className="
                  transition-transform duration-300
                  group-hover:scale-110
                "
              />

              <span
                className="
                  pointer-events-none absolute -bottom-10
                  left-1/2 -translate-x-1/2
                  whitespace-nowrap rounded-lg
                  bg-foreground px-3 py-1.5
                  text-xs text-background
                  opacity-0 shadow-lg
                  transition-all duration-200
                  group-hover:opacity-100
                "
              >
                Contact
              </span>
            </button>
          </div>

          {/* Theme Toggle */}
          <div className="hidden items-center md:flex">
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="
              grid h-10 w-10 place-items-center
              rounded-xl border border-border/60
              text-foreground
              transition-all duration-300
              hover:bg-accent hover:text-violet-500
              active:scale-90 md:hidden
            "
          >
            {menuOpen ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-menu"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`
            grid transition-all duration-300 ease-out
            md:hidden
            ${
              menuOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }
          `}
        >
          <div className="overflow-hidden">
            <div className="mx-4 mt-4 border-t border-border/60 pt-3">

              {NAVIGATION.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`
                      flex w-full items-center gap-3
                      rounded-xl px-4 py-3
                      text-sm font-medium
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-violet-500/10 text-violet-600 dark:text-violet-400"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                      }
                    `}
                  >
                    <Icon size={19} />
                    {item.name}

                    {isActive && (
                      <span
                        className="
                          ml-auto h-2 w-2 rounded-full
                          bg-violet-500
                        "
                      />
                    )}
                  </button>
                );
              })}

              {/* Mobile Contact */}
              <button
                type="button"
                onClick={() => scrollToSection(CONTACT_ID)}
                className="
                  flex w-full items-center gap-3
                  rounded-xl px-4 py-3
                  text-sm font-medium
                  text-muted-foreground
                  transition-colors hover:bg-accent
                "
              >
                <Mail size={19} />
                Contact
              </button>

              {/* Mobile Theme */}
              <div
                className="
                  flex items-center justify-between
                  border-t border-border/60
                  px-4 py-4
                "
              >
                <span className="
                  text-sm font-medium text-muted-foreground
                ">
                  Appearance
                </span>

                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Progress */}
        
      </nav>
    </header>
  );
}
