"use client";

import { techStack } from "@/data/portfolio";
import { SectionHeading, StaggerContainer, StaggerItem } from "@/components/animations/TextEffects";
import { SpotlightCard } from "@/components/animations/InteractiveEffects";
import { motion } from "framer-motion";

export function TechStack() {
  return (
    <section id="tech-stack" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="Tech Stack"
          title="Tools & Technologies"
          description="The modern tools and technologies I use to build exceptional products."
        />

        <StaggerContainer
          className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8"
          staggerDelay={0.04}
        >
          {techStack.map((tech) => (
            <StaggerItem key={tech.name}>
              <SpotlightCard className="rounded-xl h-full" spotlightColor={`${tech.color}15`}>
                <motion.div
                  className="group flex h-full flex-col items-center justify-center gap-3 rounded-xl border border-border/40 bg-card/40 p-5 backdrop-blur-sm transition-all duration-300 hover:bg-card/60 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${tech.color}12` }}
                  >
                    <span className="text-lg font-bold" style={{ color: tech.color }}>
                      {tech.name.charAt(0)}
                    </span>
                  </div>
                  <span className="text-center text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-200">
                    {tech.name}
                  </span>
                </motion.div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
