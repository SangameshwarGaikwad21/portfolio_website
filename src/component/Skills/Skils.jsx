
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
  SiFirebase,
  SiSupabase,
  SiRender,
} from "react-icons/si";

import { motion } from "framer-motion";
import { BorderBeam } from "@/components/ui/border-beam";

const SkillsPage = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "Python", icon: SiPython, color: "#3776AB" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
        { name: "HTML", icon: SiHtml5, color: "#E34F26" },
        { name: "CSS", icon: SiCss, color: "#1572B6" },
      ],
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
        { name: "React.js", icon: SiReact, color: "#61DAFB" },
        { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
        { name: "Express.js", icon: SiExpress, color: "#777777" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
        { name: "Framer Motion", icon: SiFramer, color: "#FF0080" },
      ],
    },
    {
      title: "Developer Tools & Platforms",
      skills: [
        { name: "Docker", icon: SiDocker, color: "#2496ED" },
        { name: "Git", icon: SiGit, color: "#F05032" },
        { name: "GitHub", icon: SiGithub, color: "#181717" },
        { name: "Postman", icon: SiPostman, color: "#FF6C37" },
        { name: "Vercel", icon: SiVercel, color: "#000000" },
        { name: "Render", icon: SiRender, color: "#46E3B7" },
      ],
    },
    {
      title: "Database & Backend",
      skills: [
        { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "Redis", icon: SiRedis, color: "#FF4438" },
      //{ name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
      //{ name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      ],
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-background px-6 py-24 text-foreground transition-colors duration-300 md:px-10">

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Skills
          </h1>
        </motion.div>

        {/* Categories */}
        <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2 lg:gap-x-24">

          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -3 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card/90 p-6 shadow-xl backdrop-blur-xl transition-colors duration-300 md:p-7"
            >

              {/* Card Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition duration-500 group-hover:bg-purple-500/20" />

              {/* Category Header */}
              <div className="relative mb-6 flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(96,165,250,0.9)]" />

                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  {category.title}
                </h2>
              </div>

              {/* Skill Badges */}
              <div className="relative flex flex-wrap gap-2.5">

                {category.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{
                        scale: 1.06,
                        y: -2,
                      }}
                      whileTap={{
                        scale: 0.96,
                      }}
                      className="
                        group/skill flex cursor-default items-center gap-2
                        rounded-full border border-border/60
                        bg-background/70 px-3.5 py-2
                        backdrop-blur-sm
                        transition-colors duration-300
                        hover:border-blue-500/40
                        hover:bg-accent
                      "
                    >
                      {/* Technology Icon */}
                      <Icon
                        aria-hidden="true"
                        className="shrink-0 text-base"
                        style={{ color: skill.color }}
                      />

                      {/* Skill Name */}
                      <span className="whitespace-nowrap text-sm font-medium text-foreground transition-colors group-hover/skill:text-blue-600 dark:group-hover/skill:text-blue-400">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}

              </div>

              {/* RGB Border Beam 1 */}
              <BorderBeam
                duration={8}
                size={300}
                className="from-transparent via-blue-500 to-transparent"
              />

              {/* RGB Border Beam 2 */}
              <BorderBeam
                duration={8}
                delay={4}
                size={300}
                borderWidth={2}
                className="from-transparent via-purple-500 to-transparent"
              />

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default SkillsPage;
