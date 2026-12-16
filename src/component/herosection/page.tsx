"use client";

import { useMemo, useRef } from "react";
import type { MouseEvent } from "react";

import { Meteors } from "@/components/ui/meteors";
import { AuroraText } from "@/components/ui/aurora-text";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

import { ArrowDown } from "lucide-react";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/SangameshwarGaikwad21",
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sangameshwar-gaikwad-a83426340/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:sangamgaikwad214@gmail.com",
    icon: FaEnvelope,
    external: false,
  },
];

const ROLES = [
  {
    label: "Full Stack Developer",
    style:
      "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300",
    dot: "bg-violet-500",
  },
  {
    label: "AI Engineer",
    style:
      "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    dot: "bg-cyan-500",
  },
];

// Same gap the navbar keeps, so a section heading never lands under the floating bar.
const SCROLL_OFFSET = 96;

const EASE = [0.22, 1, 0.36, 1] as const;

// Built once per motion preference instead of on every render.
function buildVariants(reduce: boolean): { container: Variants; item: Variants } {
  return {
    container: {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: reduce ? 0 : 0.12,
          delayChildren: reduce ? 0 : 0.05,
        },
      },
    },
    item: {
      hidden: {
        opacity: 0,
        y: reduce ? 0 : 32,
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: reduce ? 0 : 0.7,
          ease: EASE,
        },
      },
    },
  };
}

export default function HeroSection() {
  const reduce = useReducedMotion() ?? false;

  const sectionRef = useRef<HTMLElement>(null);

  const { container, item } = useMemo(() => buildVariants(reduce), [reduce]);

  // The content drifts up and fades as the hero scrolls away.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.8],
    [1, reduce ? 1 : 0]
  );

  // Real links (#projects, #contact) that still scroll smoothly and clear the navbar.
  const handleAnchorClick =
    (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();

      window.scrollTo({
        top: Math.max(
          target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET,
          0
        ),
        behavior: reduce ? "auto" : "smooth",
      });

      window.history.replaceState(null, "", `#${id}`);
    };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-6 pb-24 pt-32 text-foreground transition-colors duration-300"
    >
      {/* Background: hidden for visitors who prefer reduced motion */}
      <div aria-hidden="true" className="motion-reduce:hidden">
        <Meteors number={20} />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-2/3 h-72 w-72 rounded-full bg-cyan-500/15 blur-[110px]"
      />

      {/* Fades the hero into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background"
      />

      {/* Main content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-5xl text-center"
      >
        {/* Greeting */}
        <motion.p
          variants={item}
          className="mb-5 text-lg font-medium text-violet-600 dark:text-violet-400"
        >
          <span
            aria-hidden="true"
            className="inline-block origin-[70%_70%] motion-safe:animate-[wave_2.4s_ease-in-out_1]"
          >
            👋
          </span>{" "}
          Hello, I&apos;m
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-balance text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <AuroraText>Sangameshwar</AuroraText>
          <br />

          <span className="bg-gradient-to-r from-violet-500 via-cyan-500 to-pink-500 bg-clip-text text-transparent">
            Balaji Gaikwad
          </span>
        </motion.h1>

        {/* Developer roles */}
        <motion.ul
          variants={item}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {ROLES.map((role) => (
            <li
              key={role.label}
              className={`flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-medium backdrop-blur-lg ${role.style}`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${role.dot}`}
              />
              {role.label}
            </li>
          ))}
        </motion.ul>

        {/* Introduction */}
        <motion.p
          variants={item}
          className="mx-auto mt-8 max-w-2xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg"
        >
          I build modern, scalable and responsive web applications using
          React, Next.js, Node.js, MongoDB and AI technologies. I enjoy
          creating clean user experiences and solving real-world problems
          through software.
        </motion.p>

        {/* Call-to-action links */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            onClick={handleAnchorClick("projects")}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl hover:shadow-violet-500/40 hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none sm:w-auto"
          >
            View my projects
            <ArrowDown
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transition-none"
            />
          </a>

          <a
            href="#contact"
            onClick={handleAnchorClick("contact")}
            className="inline-flex w-full items-center justify-center rounded-2xl border border-border bg-card px-8 py-3.5 font-semibold text-foreground shadow-sm transition hover:border-violet-500 hover:bg-accent active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none sm:w-auto"
          >
            Contact me
          </a>
        </motion.div>

        {/* Social links */}
        <motion.ul variants={item} className="mt-12 flex justify-center gap-4">
          {SOCIALS.map(({ label, href, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                title={label}
                aria-label={external ? `${label} (opens in a new tab)` : label}
                {...(external
                  ? {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : {})}
                className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-violet-500 hover:bg-violet-500/10 hover:text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:hover:text-violet-400"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Scroll indicator */}
      <a
        href="#about"
        onClick={handleAnchorClick("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 rounded-full p-2 text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 sm:block"
      >
        <ArrowDown size={22} className="motion-safe:animate-bounce" />
      </a>
    </section>
  );
}

/*
  Add this once to your global CSS (globals.css) for the waving hand:

  @keyframes wave {
    0%, 60%, 100% { transform: rotate(0deg); }
    10%, 30%      { transform: rotate(14deg); }
    20%, 40%      { transform: rotate(-8deg); }
    50%           { transform: rotate(10deg); }
  }
*/