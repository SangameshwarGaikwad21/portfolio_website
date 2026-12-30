
"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Code2,
  Database,
  Layers,
  Rocket,
  GraduationCap,
  MapPin,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";

const HIGHLIGHTS = [
  {
    icon: Code2,
    title: "Full Stack",
    description: "Building modern web applications",
    number: "01",
  },
  {
    icon: Database,
    title: "Backend",
    description: "APIs, databases & scalable systems",
    number: "02",
  },
  {
    icon: Layers,
    title: "Frontend",
    description: "Responsive and interactive interfaces",
    number: "03",
  },
];

export default function AboutSection() {
  const reduce = !!useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.12,
      },
    },
  };

  const item: Variants = {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : 25,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.7,
      },
    },
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#05030a] px-4 py-20 text-white sm:px-8 sm:py-28 lg:px-12"
    >
      {/* Background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-700/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-96 w-96 rounded-full bg-orange-600/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-red-700/10 blur-[130px]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="relative mx-auto max-w-7xl"
      >
        {/* Section heading */}
        <motion.div
          variants={item}
          className="mb-14 flex flex-col gap-5 sm:mb-20"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-400">
              Get to know me
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2
              id="about-heading"
              className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
            >
              About{" "}
              <span className="bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                me.
              </span>
            </h2>
          </div>
        </motion.div>

        {/* Main layout */}
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* LEFT: Profile visual */}
          <motion.div variants={item} className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="group relative">

              {/* Image glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-red-600/30 via-orange-500/20 to-yellow-400/20 blur-3xl"
              />

              {/* Image frame */}
              <div className="relative overflow-hidden rounded-[2rem] border border-orange-400/25 bg-[#100b13] p-2 shadow-2xl sm:p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/image.jpg"
                    alt="Portrait of Sangameshwar Balaji Gaikwad"
                    fill
                    priority
                    sizes="(min-width: 1024px) 28rem, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05030a]/70 via-transparent to-transparent"
                  />

                  {/* Image caption */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-orange-300">
                      Developer · Learner · Creator
                    </p>
                    <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                      Sangameshwar
                    </h3>
                    <p className="text-sm text-gray-300">
                      Balaji Gaikwad
                    </p>
                  </div>
                </div>

                <div aria-hidden="true" className="motion-reduce:hidden">
                  <BorderBeam
                    duration={8}
                    size={300}
                    className="from-transparent via-orange-500 to-transparent"
                  />
                  <BorderBeam
                    duration={8}
                    delay={4}
                    size={300}
                    borderWidth={2}
                    className="from-transparent via-red-500 to-transparent"
                  />
                </div>
              </div>

              {/* Floating developer badge */}
              <motion.div
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl border border-orange-400/30 bg-[#100b13] px-4 py-3 shadow-xl sm:-right-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-orange-500">
                  <Rocket className="h-5 w-5" aria-hidden="true" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-orange-100">
                    Full Stack Developer
                  </p>
                  <p className="text-xs text-gray-400">
                    Building & learning
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Small decorative detail */}
            <div className="mt-12 flex items-center gap-3 text-xs text-gray-500">
              <Sparkles className="h-4 w-4 text-orange-400" />
              <span>Passionate about technology and development</span>
            </div>
          </motion.div>

          {/* RIGHT: About content */}
          <motion.div variants={item} className="min-w-0">

            {/* Introduction panel */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-32 w-32 rounded-full bg-orange-500/5 blur-3xl"
              />

              <div className="relative space-y-5 text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 lg:text-lg">
                <p>
                  I&apos;m a final-year Computer Science Engineering student and a{" "}
                  <strong className="font-semibold text-orange-300">
                    Full Stack Developer
                  </strong>{" "}
                  from Pune, India.
                </p>

                <p>
                  I completed my{" "}
                  <strong className="font-semibold text-orange-300">
                    Diploma in Computer Engineering
                  </strong>{" "}
                  at JSPM Polytechnic, Hadapsar, Pune with First Class, which gave me a strong foundation in programming and software development.
                </p>

                <p>
                  I&apos;ve built a real-time chat app, an e-commerce platform and a blog platform, focusing on responsive UI, authentication, real-time communication and scalable backend design.
                </p>
              </div>
            </div>

            {/* Expertise heading */}
            <div className="mb-5 mt-9 flex items-center justify-between">
              <h3 className="text-lg font-bold sm:text-xl">
                What I work with
              </h3>
              <span className="text-xs font-medium tracking-wider text-gray-500">
                MY EXPERTISE
              </span>
            </div>

            {/* Expertise cards */}
            <div className="space-y-3">
              {HIGHLIGHTS.map(({ icon: Icon, title, description, number }) => (
                <motion.div
                  key={title}
                  whileHover={reduce ? undefined : { x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-colors duration-300 hover:border-orange-400/40 hover:bg-orange-500/[0.06] sm:gap-5 sm:p-5"
                >
                  <span className="text-xs font-medium text-gray-600">
                    {number}
                  </span>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-400/20 bg-orange-500/10">
                    <Icon
                      className="h-6 w-6 text-orange-400"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-white sm:text-base">
                      {title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-gray-400 sm:text-sm">
                      {description}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-gray-600 transition-colors group-hover:text-orange-400"
                    aria-hidden="true"
                  />
                </motion.div>
              ))}
            </div>

            {/* Goal */}
            <div className="mt-8 border-l-2 border-orange-500/60 pl-5">
              <p className="text-sm leading-7 text-gray-400 sm:text-base sm:leading-8 lg:text-lg">
                My goal is to join a team where I can solve real-world problems, build impactful products and keep learning every day.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom information strip */}
        <motion.div
          variants={item}
          className="mt-16 grid gap-4 border-t border-white/10 pt-8 sm:mt-24 sm:grid-cols-2 sm:gap-8"
        >
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
              <GraduationCap
                className="h-6 w-6 text-orange-400"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Education
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-200">
                Computer Science Engineering student
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
              <MapPin
                className="h-6 w-6 text-orange-400"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Location
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-200">
                Pune, India
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
