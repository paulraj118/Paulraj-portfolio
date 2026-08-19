"use client";

import { Download, FileText, Briefcase, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { experiences, education } from "@/data/portfolio";
import { SectionHeading } from "@/components/animations/TextEffects";
import { FadeIn } from "@/components/animations/FadeIn";
import { SpotlightCard } from "@/components/animations/InteractiveEffects";
import { GradientOrb } from "@/components/effects/BackgroundEffects";

export function Resume() {
  return (
    <section id="resume" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <GradientOrb className="-right-40 top-1/3" color="secondary" size={400} />

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="Resume"
          title="Career Summary"
          description="A concise overview of my professional journey."
        />

        <div className="space-y-10">
          {/* Experience Timeline */}
          <FadeIn>
            <h3 className="mb-5 flex items-center gap-2.5 text-base font-semibold">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Briefcase className="h-4 w-4 text-primary" />
              </div>
              Work Experience
            </h3>
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-border/40 bg-card/40 p-5 backdrop-blur-sm transition-all duration-300 hover:bg-card/60"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground text-[15px]">{exp.role}</h4>
                      <p className="text-sm text-primary">{exp.company}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{exp.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Education */}
          <FadeIn delay={0.2}>
            <h3 className="mb-5 flex items-center gap-2.5 text-base font-semibold">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                <GraduationCap className="h-4 w-4 text-accent" />
              </div>
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-xl border border-border/40 bg-card/40 p-5 backdrop-blur-sm transition-all duration-300 hover:bg-card/60"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground text-[15px]">{edu.degree}</h4>
                      <p className="text-sm text-muted-foreground">{edu.institution}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">{edu.duration}</span>
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                        {edu.cgpa}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Download CTA */}
        <FadeIn delay={0.3}>
          <SpotlightCard className="rounded-2xl mt-12">
            <div className="flex flex-col items-center gap-5 rounded-2xl border border-border/40 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 p-8 text-center backdrop-blur-sm sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <FileText className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Download Full Resume</h3>
                  <p className="text-sm text-muted-foreground">Get the complete PDF version</p>
                </div>
              </div>
              <Button
                size="lg"
                className="rounded-full bg-gradient-to-r from-primary to-secondary px-8 text-white shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:scale-105"
                render={<a href="/resume.pdf" download />}
              >
                <Download className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </SpotlightCard>
        </FadeIn>
      </div>
    </section>
  );
}
