"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "@/data/skills";
import { SectionHeading, StaggerContainer, StaggerItem } from "@/components/animations/TextEffects";
import { GradientOrb } from "@/components/effects/BackgroundEffects";
import type { SkillCategory } from "@/types";

const categories: (SkillCategory | "All")[] = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "AI & ML",
  "Cloud & DevOps",
  "Mobile",
  "UI/UX",
  "Tools",
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | "All">("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <GradientOrb className="-left-40 top-1/3" color="primary" size={400} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="Technical Skills"
          title="Technologies I Work With"
          description="A curated collection of technologies and tools I use to build exceptional products."
        />

        {/* Category Filter — pill tabs */}
        <div className="mb-14 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              }`}
            >
              {activeCategory === category && (
                <motion.div
                  layoutId="skill-filter"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/20"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <StaggerContainer
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
              staggerDelay={0.04}
            >
              {filteredSkills.map((skill) => (
                <StaggerItem key={skill.name}>
                  <motion.div
                    whileHover={{ y: -6, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="group relative"
                  >
                    {/* Glow effect on hover */}
                    <div
                      className="absolute -inset-0.5 rounded-2xl opacity-0 blur-lg transition-all duration-500 group-hover:opacity-60"
                      style={{ background: skill.color }}
                    />

                    {/* Card */}
                    <div className="relative flex flex-col items-center gap-3 rounded-2xl border border-border/40 bg-card/60 px-4 py-6 backdrop-blur-md transition-all duration-500 group-hover:border-transparent group-hover:bg-card/80 group-hover:shadow-2xl">
                      {/* Icon container with colored ring on hover */}
                      <div className="relative">
                        <div
                          className="absolute -inset-1 rounded-xl opacity-0 blur-sm transition-all duration-500 group-hover:opacity-40"
                          style={{ background: skill.color }}
                        />
                        <div
                          className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-muted/40 transition-all duration-500 group-hover:bg-background/80 group-hover:shadow-lg"
                          style={{
                            borderColor: skill.color,
                            borderWidth: "0px",
                          }}
                        >
                          <skill.icon
                            className="h-8 w-8 transition-all duration-500 group-hover:scale-110"
                            style={{ color: undefined }}
                            aria-hidden="true"
                          />
                          {/* Colored icon overlay on hover */}
                          <skill.icon
                            className="absolute h-8 w-8 opacity-0 transition-all duration-500 group-hover:opacity-100"
                            style={{ color: skill.color }}
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      {/* Skill name */}
                      <div className="text-center">
                        <h3 className="text-sm font-semibold text-foreground/90 transition-colors duration-300 group-hover:text-foreground">
                          {skill.name}
                        </h3>
                        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60 transition-colors duration-300 group-hover:text-muted-foreground">
                          {skill.category}
                        </p>
                      </div>

                      {/* Experience badge */}
                      <div
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide transition-all duration-500"
                        style={{
                          backgroundColor: `${skill.color}12`,
                          color: `${skill.color}`,
                          borderWidth: "1px",
                          borderColor: `${skill.color}20`,
                        }}
                      >
                        {skill.yearsOfExperience} {skill.yearsOfExperience === 1 ? "Year" : "Years"}
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
