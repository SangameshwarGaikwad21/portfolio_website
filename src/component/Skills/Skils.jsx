
"use client";

import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTailwindcss,
  SiFramer,
  SiDocker,
  SiGit,
  SiGithub,
  SiMongodb,
  SiRedis,
  SiExpress,
  SiPostman,
  SiVercel,
  SiPostgresql,
  SiRender,
} from "react-icons/si";

import { motion, useReducedMotion } from "framer-motion";
import { BorderBeam } from "@/components/ui/border-beam";

// Skill categories
const CATEGORIES = [
  {
    title: "Languages",
    skills: [
      { name: "Python", icon: SiPython, color: "#4B8BBE" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#2D9CDB" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Framer Motion", icon: SiFramer, color: "#FF0080" },
    ],
  },
  {
    title: "Developer Tools & Platforms",
    skills: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Render", icon: SiRender, color: "#46E3B7" },
    ],
  },
  {
    title: "Database & Backend",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#6C8EF5" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Redis", icon: SiRedis, color: "#FF4438" },
    ],
  },
];

export default function SkillsPage() {
  const reduce = !!useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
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

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <h2
            id="skills-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
          >
            My{" "}
            <span className="bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
              skills.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base lg:text-lg">
            The languages, frameworks and tools I use to build web applications.
          </p>
        </motion.div>

        {/* Skill categories */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-orange-400/20 bg-[#100b13]/90 p-5 shadow-xl sm:p-7"
            >
              {/* Card glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-orange-500/15 blur-3xl transition duration-500 group-hover:bg-red-500/30"
              />

              <h3 className="relative mb-6 text-lg font-semibold text-orange-100">
                {category.title}
              </h3>

              {/* Skills */}
              <ul className="relative flex flex-wrap gap-2.5">
                {category.skills.map(({ name, icon: Icon, color }) => (
                  <li
                    key={name}
                    className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-base font-medium transition duration-300 hover:-translate-y-1 hover:border-orange-400/60 hover:bg-orange-500/10 motion-reduce:hover:translate-y-0"
                  >
                    <Icon
                      aria-hidden="true"
                      className="shrink-0 text-lg"
                      style={{ color }}
                    />

                    <span className="whitespace-nowrap">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Border animation */}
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
