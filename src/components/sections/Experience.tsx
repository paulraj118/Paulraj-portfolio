"use client";


import { Badge } from "@/components/ui/badge";
import { experiences } from "@/data/portfolio";
import { SectionHeading } from "@/components/animations/TextEffects";
import { FadeIn } from "@/components/animations/FadeIn";
import { GradientOrb } from "@/components/effects/BackgroundEffects";

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <GradientOrb className="right-0 top-1/4" color="accent" size={350} />
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-30" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="Career Journey"
          title="Professional Experience"
          description="A timeline of my professional journey across engineering and education."
        />

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line — gradient */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-secondary/40 to-transparent sm:left-1/2 sm:-translate-x-px" />

          <div className="space-y-14">
            {experiences.map((exp, index) => (
              <FadeIn
                key={exp.id}
                direction={index % 2 === 0 ? "right" : "left"}
                delay={index * 0.08}
              >
                <div
                  className={`relative flex flex-col sm:flex-row ${
                    index % 2 === 0 ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-5 top-7 z-10 flex h-3 w-3 -translate-x-1/2 sm:left-1/2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-20" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/40" />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-12 w-full sm:ml-0 sm:w-[calc(50%-2.5rem)] ${
                      index % 2 === 0 ? "sm:mr-auto" : "sm:ml-auto"
                    }`}
                  >
                    <div className="group rounded-2xl border border-border/40 bg-card/40 p-6 backdrop-blur-sm transition-all duration-500 hover:border-primary/20 hover:bg-card/60 hover:shadow-xl hover:shadow-primary/5">
                      {/* Header */}
                      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="text-base font-semibold text-foreground">{exp.role}</h3>
                          <p className="text-sm font-medium text-primary">{exp.company}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-muted/50 px-3 py-1 text-[11px] font-medium text-muted-foreground">
                          {exp.duration}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Responsibilities */}
                      <ul className="mb-5 space-y-2">
                        {exp.responsibilities.slice(0, 3).map((resp, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary/50" />
                            {resp}
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="bg-primary/5 text-primary text-[10px] hover:bg-primary/10 transition-colors"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
