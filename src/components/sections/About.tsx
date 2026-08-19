"use client";

import {
  Briefcase,
  GraduationCap,
  Target,
  Code2,
  Users,
  Clock,
  FolderGit2,
  Award,
  Sparkles,
} from "lucide-react";
import { education, achievements } from "@/data/portfolio";
import { SectionHeading, AnimatedCounter, StaggerContainer, StaggerItem } from "@/components/animations/TextEffects";
import { FadeIn } from "@/components/animations/FadeIn";
import { SpotlightCard } from "@/components/animations/InteractiveEffects";
import { GradientOrb } from "@/components/effects/BackgroundEffects";

const iconMap: Record<string, React.ElementType> = {
  Briefcase,
  GraduationCap,
  FolderGit2,
  Award,
  Code2,
  Users,
  Clock,
  Sparkles,
};

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <GradientOrb className="-right-40 top-0" color="secondary" size={500} />
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="About Me"
          title="Passionate Developer & Educator"
          description="I build exceptional digital products and train the next generation of developers."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left — Text Content */}
          <div className="space-y-10">
            <FadeIn>
              <div className="space-y-8">
                <div>
                  <h3 className="mb-4 flex items-center gap-2.5 text-lg font-semibold">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <Target className="h-4 w-4 text-primary" />
                    </div>
                    Professional Introduction
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-[15px]">
                    I&apos;m a motivated Full Stack Web Developer and Data Science Graduate with hands-on
                    expertise building responsive web applications, machine learning solutions, mobile
                    apps with Flutter, and mentoring students. I thrive at the intersection of software
                    engineering, data analytics, and modern UI design.
                  </p>
                </div>

                <div>
                  <h3 className="mb-4 flex items-center gap-2.5 text-lg font-semibold">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10">
                      <Briefcase className="h-4 w-4 text-secondary" />
                    </div>
                    Career Objective
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-[15px]">
                    To leverage my expertise in full-stack development and AI to build impactful products
                    that solve real-world problems, while mentoring the next wave of tech talent. I&apos;m
                    passionate about clean architecture, open source, and pushing the boundaries of
                    what&apos;s possible with modern technology.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Education Timeline */}
            <FadeIn delay={0.2}>
              <h3 className="mb-5 flex items-center gap-2.5 text-lg font-semibold">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                  <GraduationCap className="h-4 w-4 text-accent" />
                </div>
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <SpotlightCard key={edu.id} className="rounded-xl">
                    <div className="rounded-xl border border-border/40 bg-card/40 p-5 backdrop-blur-sm transition-all duration-300 hover:bg-card/60">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground text-[15px]">{edu.degree}</h4>
                          <p className="text-sm text-muted-foreground">{edu.institution}</p>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="text-xs">{edu.duration}</span>
                          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                            {edu.cgpa}
                          </span>
                        </div>
                      </div>
                      {edu.achievements.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {edu.achievements.slice(0, 2).map((ach, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary/50" />
                              {ach}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right — Stats & Strengths */}
          <div className="space-y-10">
            {/* Stats Grid */}
            <FadeIn direction="right">
              <StaggerContainer className="grid grid-cols-2 gap-4 sm:grid-cols-3" staggerDelay={0.08}>
                {achievements.map((ach) => {
                  const Icon = iconMap[ach.icon] || Code2;
                  return (
                    <StaggerItem key={ach.id}>
                      <SpotlightCard className="rounded-xl h-full">
                        <div className="group rounded-xl border border-border/40 bg-card/40 p-5 text-center backdrop-blur-sm transition-all duration-300 hover:bg-card/60 h-full">
                          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="text-2xl font-bold tracking-tight text-foreground">
                            <AnimatedCounter value={ach.value} suffix={ach.suffix} />
                          </div>
                          <div className="mt-1.5 text-xs text-muted-foreground">{ach.label}</div>
                        </div>
                      </SpotlightCard>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </FadeIn>

            {/* Strengths */}
            <FadeIn direction="right" delay={0.3}>
              <h3 className="mb-5 flex items-center gap-2.5 text-lg font-semibold">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                Core Strengths
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "System Architecture",
                  "Team Leadership",
                  "AI/ML Engineering",
                  "Technical Training",
                  "Open Source",
                  "Problem Solving",
                  "Agile/Scrum",
                  "Clean Code",
                ].map((strength) => (
                  <div
                    key={strength}
                    className="flex items-center gap-2.5 rounded-xl border border-border/30 bg-card/30 px-4 py-3 text-sm text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/20 hover:text-foreground hover:bg-card/50"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-secondary flex-shrink-0" />
                    {strength}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
