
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

  // Smooth scrolling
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
      document.removeEventListener("pointerdown", onPointerDown);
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
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-4">
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className={`
          relative w-full max-w-6xl
          overflow-hidden rounded-2xl
          border border-orange-400/20
          bg-[#100b13]/90 backdrop-blur-2xl
          shadow-[0_8px_40px_rgba(0,0,0,0.35)]
          transition-all duration-500
          ${scrolled ? "py-2" : "py-3"}
        `}
      >
        {/* Scroll progress */}
        <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden">
          <span
            ref={progressRef}
            className="block h-full origin-left scale-x-0 bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400"
          />
        </div>

        {/* Main Navbar */}
        <div className="flex items-center justify-between px-4 sm:px-6">

          {/* Logo */}
          <Link
            href="/"
            onClick={handleLogoClick}
            aria-label="Sangam - Home"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 text-lg font-bold text-white shadow-lg shadow-orange-500/20 transition duration-300 group-hover:rotate-6 group-hover:scale-105">
              S
            </span>

            <span className="text-lg font-bold tracking-tight text-white transition-colors group-hover:text-orange-400 sm:text-xl">
              Sangam<span className="text-orange-400">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex lg:gap-2">
            {NAVIGATION.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={
                    isActive ? "location" : undefined
                  }
                  className={`
                    group relative flex items-center gap-2
                    rounded-xl px-3 py-2.5
                    text-sm font-medium
                    transition-all duration-300
                    ${
                      isActive
                        ? "bg-orange-500/10 text-orange-400"
                        : "text-gray-400 hover:bg-white/[0.04] hover:text-orange-300"
                    }
                  `}
                >
                  <Icon
                    size={17}
                    strokeWidth={isActive ? 2.5 : 2}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />

                  {item.name}

                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-gradient-to-r from-red-500 to-orange-400" />
                  )}
                </button>
              );
            })}

            {/* Contact */}
            <button
              type="button"
              onClick={() => scrollToSection(CONTACT_ID)}
              aria-current={
                contactActive ? "location" : undefined
              }
              className={`
                ml-2 flex items-center gap-2
                rounded-xl border px-4 py-2.5
                text-sm font-semibold
                transition-all duration-300
                ${
                  contactActive
                    ? "border-orange-400/50 bg-gradient-to-r from-red-600 to-orange-600 text-white"
                    : "border-orange-400/30 bg-gradient-to-r from-red-600/10 to-orange-600/10 text-orange-300 hover:border-orange-400/60 hover:from-red-600/20 hover:to-orange-600/20"
                }
              `}
            >
              <Mail size={17} />
              Contact
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-orange-400/20 bg-white/[0.03] text-orange-300 transition-all duration-300 hover:border-orange-400/50 hover:bg-orange-500/10 active:scale-90 md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-menu"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`
            grid transition-all duration-300 ease-out md:hidden
            ${
              menuOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }
          `}
        >
          <div className="overflow-hidden">
            <div className="mx-4 mt-4 border-t border-orange-400/15 pt-3">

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
                      rounded-xl px-4 py-3.5
                      text-sm font-medium
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-orange-500/10 text-orange-400"
                          : "text-gray-400 hover:bg-white/[0.04] hover:text-orange-300"
                      }
                    `}
                  >
                    <Icon size={19} />
                    {item.name}

                    {isActive && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_10px_rgba(251,146,60,0.7)]" />
                    )}
                  </button>
                );
              })}

              {/* Mobile Contact */}
              <button
                type="button"
                onClick={() => scrollToSection(CONTACT_ID)}
                className={`
                  flex w-full items-center gap-3
                  rounded-xl px-4 py-3.5
                  text-sm font-medium transition-all duration-200
                  ${
                    contactActive
                      ? "bg-orange-500/10 text-orange-400"
                      : "text-gray-400 hover:bg-white/[0.04] hover:text-orange-300"
                  }
                `}
              >
                <Mail size={19} />
                Contact

                {contactActive && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-orange-400" />
                )}
              </button>

              {/* Mobile menu footer */}
              <div className="mt-3 border-t border-orange-400/15 px-4 py-4">
                <p className="text-xs text-gray-500">
                  Building something great.
                </p>
                <p className="mt-1 text-xs font-medium text-orange-400">
                  Sangameshwar Gaikwad
                </p>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
