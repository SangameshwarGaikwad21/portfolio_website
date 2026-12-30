
"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ExternalLink,
  ArrowUpRight,
  FolderGit2,
  Sparkles,
} from "lucide-react";
import { BsGithub } from "react-icons/bs";
import { BorderBeam } from "@/components/ui/border-beam";

type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Login Website",
    description:
      "A modern full-stack authentication application with a clean and responsive user experience.",
    image: "/login.png",
    tech: ["Next.js", "Node.js", "MongoDB"],
    github: "https://github.com/SangameshwarGaikwad21/Login-app",
    live: "https://login-app-ruddy-seven.vercel.app/",
  },
  {
    id: 2,
    title: "Blog Website",
    description:
      "A full-stack community blogging platform built with modern technologies and scalable backend services.",
    image: "/blog-website.png",
    tech: ["React.js", "Node.js", "MongoDB", "Docker", "Redis"],
    github: "https://github.com/SangameshwarGaikwad21/blog_website",
    live: "https://blogcommunity.vercel.app/",
  },
  {
    id: 3,
    title: "E-Commerce Website",
    description:
      "A modern e-commerce platform with a responsive interface and a scalable application architecture.",
    image: "/project2.png",
    tech: ["Next.js", "Node.js", "MongoDB", "TypeScript"],
    github: "https://github.com/SangameshwarGaikwad21/E-commerce",
    live: "https://shop-nexus-eight.vercel.app/",
  },
  {
    id: 4,
    title: "Habit Tracker",
    description:
      "A full-stack habit tracking application to build consistent daily habits, manage tasks and routines, track progress, and take on personal challenges.",
    image: "/habit.png",
    tech: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "NextAuth.js",
      "Tailwind CSS",
      "Framer Motion",
    ],
    github: "https://github.com/SangameshwarGaikwad21/Habit_tracker",
    live: "https://habit-tracker-alpha-amber.vercel.app/",
  },
];

const buildVariants = (
  reduce: boolean
): {
  container: Variants;
  card: Variants;
} => ({
  container: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.12,
      },
    },
  },
  card: {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
});

const ProjectPage = () => {
  const reduce = useReducedMotion() ?? false;

  const { container, card } = useMemo(
    () => buildVariants(reduce),
    [reduce]
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#05030a] px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-12"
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
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-8 sm:mb-10"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-400">
              My Work
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2
              id="projects-heading"
              className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
            >
              Featured{" "}
              <span className="bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Projects.
              </span>
            </h2>

            <p className="max-w-md text-sm leading-7 text-gray-400 sm:text-base">
              A collection of projects where I experiment, build, and turn ideas
              into real-world applications.
            </p>
          </div>
        </motion.div>

        {/* Project count */}
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <FolderGit2 className="h-4 w-4 text-orange-400" />
            Selected projects
          </div>

          <span className="font-mono text-sm text-orange-400">
            0{projects.length} Projects
          </span>
        </div>

        {/* Projects grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.article
              key={project.id}
              variants={card}
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -7,
                      transition: {
                        type: "spring",
                        stiffness: 260,
                        damping: 22,
                      },
                    }
              }
              className="group relative min-w-0"
            >
              {/* Card glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-br from-red-600/20 via-orange-500/10 to-yellow-400/10 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100"
              />

              {/* Card */}
              <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-orange-400/15 bg-[#100b13]/95 shadow-2xl transition-colors duration-300 group-hover:border-orange-400/40">
                {/* Project image */}
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo of ${project.title}`}
                  className="relative block h-40 overflow-hidden bg-[#08050b] sm:h-44"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                  />

                  {/* Project number */}
                  <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <span className="text-orange-400">PROJECT</span>
                    {String(project.id).padStart(2, "0")}
                  </div>

                  {/* Preview icon */}
                  <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition duration-300 group-hover:border-orange-400 group-hover:bg-orange-500">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </a>

                {/* Project content */}
                <div className="flex flex-1 flex-col p-4">
                  {/* Title and description */}
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-orange-300 sm:text-xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-gray-400 sm:text-sm">
                      {project.description}
                    </p>
                  </div>

                  {/* Technology heading */}
                  <div className="mb-2 mt-5 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-orange-400" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Technologies
                    </span>
                  </div>

                  {/* Technology tags */}
                  <ul
                    aria-label={`Technologies used in ${project.title}`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-orange-400/15 bg-orange-500/[0.05] px-2.5 py-1.5 text-[11px] font-medium text-orange-100 transition duration-300 hover:border-orange-400/40 hover:bg-orange-500/10 sm:text-xs"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Action buttons */}
                  <div className="mt-5 grid grid-cols-2 gap-2 border-t border-white/10 pt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-xs font-semibold text-gray-300 transition duration-300 hover:border-orange-400/40 hover:bg-orange-500/10 hover:text-orange-300 active:scale-95"
                    >
                      <BsGithub className="h-4 w-4" />
                      GitHub
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View live demo of ${project.title}`}
                      className="flex min-h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 px-3 text-xs font-semibold text-white shadow-lg shadow-orange-900/20 transition duration-300 hover:from-red-500 hover:to-orange-500 hover:shadow-orange-500/20 active:scale-95"
                    >
                      Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Border beam */}
                <div aria-hidden="true" className="motion-reduce:hidden">
                  <BorderBeam
                    duration={10}
                    size={250}
                    className="from-transparent via-orange-500 to-transparent"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectPage;
