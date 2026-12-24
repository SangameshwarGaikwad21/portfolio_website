"use client";

import { useMemo } from "react";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ExternalLink } from "lucide-react";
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
    "Framer Motion"
  ],
  github: "https://github.com/SangameshwarGaikwad21/Habit_tracker",
  live: "https://habit-tracker-alpha-amber.vercel.app/",
},
];

const colors = [
  "from-cyan-600 to-blue-500",
  "from-orange-600 to-pink-500",
  "from-green-600 to-emerald-500",
  "from-orange-600 to-red-500",
  "from-yellow-600 to-orange-500",
  "from-fuchsia-600 to-violet-500",
];

const beamColors = ["via-cyan-400", "via-purple-500", "via-emerald-400"];

function buildVariants(reduce: boolean): { container: Variants; card: Variants } {
  return {
    container: {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: reduce ? 0 : 0.15,
        },
      },
    },
    card: {
      hidden: {
        opacity: 0,
        y: reduce ? 0 : 40,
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
  };
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-card";

const ProjectPage = () => {
  const reduce = useReducedMotion() ?? false;

  const { container, card } = useMemo(() => buildVariants(reduce), [reduce]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full scroll-mt-24 overflow-hidden bg-background px-4 py-16 text-foreground transition-colors duration-300 sm:px-6 sm:py-20 md:py-24"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-purple-500/10 blur-[100px] sm:h-[500px] sm:w-[500px] sm:blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: reduce ? 0 : 0.6 }}
          className="mb-10 text-center sm:mb-14 md:mb-16 md:text-left"
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-cyan-600 dark:text-cyan-400 sm:mb-4 sm:text-sm">
            MY WORK
          </p>

          <h2
            id="projects-heading"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Featured Projects
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base md:mx-0 md:text-lg">
            A collection of projects where I experiment, build, and turn ideas
            into real-world applications.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => {
            const color = colors[index % colors.length];
            const beam = beamColors[index % beamColors.length];

            return (
              <motion.article
                key={project.id}
                variants={card}
                whileHover={
                  reduce
                    ? undefined
                    : {
                        y: -8,
                        transition: { type: "spring", stiffness: 260, damping: 22 },
                      }
                }
                className="group relative w-full"
              >
                {/* Card Glow */}
                <div
                  aria-hidden="true"
                  className={`absolute -inset-1 hidden rounded-3xl bg-gradient-to-r ${color} opacity-0 blur-2xl transition duration-500 md:block md:group-hover:opacity-30`}
                />

                {/* Project Card */}
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-3 text-card-foreground shadow-2xl transition-colors duration-300 sm:p-4">
                  {/* Project Image: also opens the live demo */}
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block h-48 overflow-hidden rounded-2xl sm:h-56"
                  >
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out motion-reduce:transition-none md:group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70 transition-opacity duration-500 md:group-hover:opacity-30" />

                    {/* Project Number */}
                    <div className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm sm:left-4 sm:top-4">
                      {String(project.id).padStart(2, "0")}
                    </div>
                  </a>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    {/* Project Title */}
                    <h3
                      className={`text-xl font-bold text-foreground transition-all duration-300 sm:text-2xl md:group-hover:bg-gradient-to-r ${color} md:group-hover:bg-clip-text md:group-hover:text-transparent`}
                    >
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground sm:mt-3 sm:text-base">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <ul
                      aria-label={`Technologies used in ${project.title}`}
                      className="mt-5 flex flex-wrap gap-2 sm:mt-6"
                    >
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-lg border border-border bg-muted/60 px-2.5 py-1.5 text-[11px] font-medium text-foreground transition-colors duration-300 sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs md:hover:border-cyan-500/40 md:hover:bg-accent"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {/* Links: real anchors, so they can be opened in a new tab, copied and crawled */}
                    <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-7 sm:gap-3">
                      {/* GitHub */}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                        className={`flex items-center justify-center gap-2 rounded-xl border border-border bg-muted/60 px-3 py-2.5 text-xs font-medium text-foreground transition-all duration-300 active:scale-95 sm:px-4 sm:py-3 sm:text-sm md:hover:border-cyan-500/40 md:hover:bg-accent ${focusRing}`}
                      >
                        <BsGithub className="h-4 w-4" aria-hidden="true" />
                        GitHub
                      </a>

                      {/* Live Demo */}
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View live demo of ${project.title} (opens in a new tab)`}
                        className={`flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${color} px-3 py-2.5 text-xs font-semibold text-white shadow-lg transition-all duration-300 active:scale-95 motion-reduce:transition-none sm:px-4 sm:py-3 sm:text-sm md:hover:scale-[1.03] md:hover:shadow-xl ${focusRing}`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Live Demo
                      </a>
                    </div>

                    {/* Bottom Gradient Line */}
                    <div
                      aria-hidden="true"
                      className={`mt-5 h-[2px] w-full rounded-full bg-gradient-to-r ${color} transition-all duration-700 ease-out motion-reduce:transition-none sm:mt-6 md:w-0 md:group-hover:w-full`}
                    />
                  </div>

                  {/* Animated Border Beam: hidden for visitors who prefer reduced motion */}
                  <div aria-hidden="true" className="motion-reduce:hidden">
                    <BorderBeam
                      duration={10}
                      size={250}
                      className={`from-transparent ${beam} to-transparent`}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectPage;