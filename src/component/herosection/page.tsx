
"use client";

import Image from "next/image";
import { useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const CARTOON_SRC = "/cartoon.png";
//const CARTOON_VIDEO_SRC ="/coder-avatar-3d.mp4"

const SOCIALS = [
  {
    name: "GitHub",
    href: "https://github.com/SangameshwarGaikwad21",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sangameshwar-gaikwad-a83426340/",
    icon: FaLinkedin,
  },
  {
    name: "Email",
    href: "mailto:sangamgaikwad214@gmail.com",
    icon: FaEnvelope,
  },
];

function ProfilePhoto({ still }: { still: boolean }) {
  return (
    <motion.div
      initial={still ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative flex w-full justify-center"
    >
      {/* Outer glow */}
      <div className="absolute inset-0 m-auto h-56 w-56 rounded-full bg-orange-500/20 blur-[70px] sm:h-80 sm:w-80" />

      {/* Orbit */}
      <div className="relative flex h-56 w-56 items-center justify-center sm:h-80 sm:w-80 lg:h-[400px] lg:w-[400px]">
        <div className="absolute inset-0 rounded-full border border-dashed border-orange-400/20" />

        {/* Animated border */}
        <motion.div
          animate={still ? undefined : { rotate: 360 }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-[8%] rounded-full bg-[conic-gradient(from_0deg,#ff4d00,#ffb52e,#ff2929,#ff4d00)]"
        />

        {/* Profile photo */}
    <div className="absolute inset-[10%] overflow-hidden rounded-full border-[5px] border-[#08050b] bg-[#100b13]">

  <Image
    src={CARTOON_SRC}
    alt="Sangameshwar Gaikwad - Full Stack Developer"
    fill
    priority
    sizes="(max-width: 640px) 200px, (max-width: 1024px) 280px, 340px"
    className="object-cover object-center"
  />

  {/* Video */}
  {/* <video
    src={CARTOON_VIDEO_SRC}
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    className="h-full w-full object-cover object-center"
    aria-label="Animated developer avatar"
  /> */}

</div>


        {/* Floating cartoon developer */}
        <motion.div
          initial={still ? false : { opacity: 0, scale: 0.7 }}
          animate={
            still
              ? { opacity: 1, scale: 1 }
              : {
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0],
                  rotate: [0, 2, 0, -2, 0],
                }
          }
          transition={
            still
              ? { duration: 0.4 }
              : {
                  opacity: { duration: 0.7, delay: 0.5 },
                  scale: { duration: 0.7, delay: 0.5 },
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }
          }
          className="absolute -right-[12%] bottom-[12%] z-30 w-[34%] max-w-40"
        >
          
        </motion.div>

        {/* Orbit dot */}
        <motion.div
          animate={still ? undefined : { rotate: 360 }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0"
        >
          <div className="absolute right-0 top-1/2 h-4 w-4 rounded-full bg-orange-500 shadow-[0_0_25px_8px_rgba(249,115,22,0.5)]" />
        </motion.div>

        {/* Floating label */}
        <motion.div
          animate={still ? undefined : { y: [0, -5, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-orange-400/30 bg-[#100b13] px-4 py-3 text-xs font-medium text-orange-100 shadow-xl sm:bottom-1"
        >
          <Sparkles size={15} className="text-orange-300" />
          BUILDING SOMETHING GREAT
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  const goTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  return (
    <main
      id="home"
      className="relative min-h-svh w-full overflow-hidden bg-[#05030a] px-5 pb-12 pt-24 text-white sm:px-8 sm:pb-20 sm:pt-28 lg:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-700/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-72 h-96 w-96 rounded-full bg-orange-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-red-700/10 blur-[130px]" />

      <div className="relative mx-auto flex min-h-[calc(100svh-7rem)] max-w-7xl flex-col justify-center">
        <div className="grid grid-cols-1 items-center gap-5 sm:gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">

          {/* PHOTO: First on mobile, right side on desktop */}
          <div className="order-1 flex justify-center lg:order-2">
            <ProfilePhoto still={!!shouldReduceMotion} />
          </div>

          {/* LEFT CONTENT */}
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left"
          >
            {/* Availability */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/5 px-4 py-2 text-xs font-medium text-orange-300 sm:mb-6 sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              Available for opportunities
            </div>

            {/* Intro */}
            <p className="mb-2 text-sm font-medium tracking-wide text-gray-400 sm:text-base">
              Hello, I'm
            </p>

            {/* Name */}
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Sangameshwar
              <span className="block bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Gaikwad.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:mt-5 sm:text-base sm:leading-8 lg:text-lg">
              I build modern web applications using React, Next.js,
              TypeScript and Node.js. I enjoy turning ideas into
              practical digital products, writing clean code and
              solving real-world problems through technology.
            </p>

            {/* CTA buttons */}
            <div className="mt-6 flex w-full max-w-md flex-col gap-3 sm:mt-8 sm:flex-row lg:max-w-none">
              <button
                type="button"
                onClick={() => goTo("projects")}
                className="group flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-orange-600 px-6 py-4 text-sm font-bold shadow-[0_10px_35px_rgba(234,88,12,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(234,88,12,0.3)] sm:w-auto sm:text-base"
              >
                View my projects
                <ArrowRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <button
                type="button"
                onClick={() => goTo("contact")}
                className="group flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border border-orange-400/30 bg-white/[0.02] px-6 py-4 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:border-orange-400/70 hover:bg-orange-500/5 sm:w-auto sm:text-base"
              >
                Contact me
                <ArrowRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>

            {/* Social links */}
            <div className="mt-6 flex items-center justify-center gap-4 sm:mt-8 lg:justify-start">
              {SOCIALS.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={
                      social.name === "Email" ? undefined : "_blank"
                    }
                    rel={
                      social.name === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.name}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-300 transition duration-300 hover:-translate-y-1 hover:border-orange-400/50 hover:bg-orange-500/10 hover:text-orange-300"
                  >
                    <Icon size={21} />
                  </a>
                );
              })}
            </div>
          </motion.section>
        </div>

        {/* Location */}
        <div className="mt-8 flex justify-center lg:mt-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-gray-400 sm:text-sm">
            <MapPin size={15} className="text-orange-400" />
            Based in India
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          onClick={() => goTo("about")}
          className="mx-auto mt-5 flex items-center gap-2 text-xs text-gray-500 transition hover:text-orange-300 sm:mt-8"
        >
          Explore more
          <ArrowDown size={15} />
        </button>
      </div>
    </main>
  );
}
