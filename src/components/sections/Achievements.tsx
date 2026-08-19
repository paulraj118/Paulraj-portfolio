"use client";

import { motion } from "framer-motion";
import { Briefcase, FolderGit2, GraduationCap, Code2, Clock } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { SectionHeading, AnimatedCounter, StaggerContainer, StaggerItem } from "@/components/animations/TextEffects";
import { SpotlightCard } from "@/components/animations/InteractiveEffects";
import { GradientOrb } from "@/components/effects/BackgroundEffects";

const iconMap: Record<string, React.ElementType> = {
  Briefcase,
  FolderGit2,
  GraduationCap,
  Award: Code2,
  Clock,
  GitPullRequest: Code2,
};

export function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <GradientOrb className="-right-20 top-1/2" color="accent" size={350} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="Impact"
          title="Achievements & Milestones"
          description="Numbers that reflect my dedication and impact in the tech industry."
        />

        <StaggerContainer
          className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6"
          staggerDelay={0.08}
        >
          {achievements.map((ach) => {
            const Icon = iconMap[ach.icon] || Code2;
            return (
              <StaggerItem key={ach.id}>
                <SpotlightCard className="rounded-2xl h-full">
                  <motion.div
                    className="group rounded-2xl border border-border/40 bg-card/40 p-6 text-center backdrop-blur-sm transition-all duration-500 hover:border-primary/20 hover:bg-card/60 hover:shadow-lg hover:shadow-primary/5 h-full"
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-3xl font-bold tracking-tighter text-foreground">
                      <AnimatedCounter value={ach.value} suffix={ach.suffix} duration={2.5} />
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground font-medium">{ach.label}</div>
                  </motion.div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
