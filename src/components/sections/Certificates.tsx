"use client";

import { Award, Calendar, Building2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { certificates } from "@/data/portfolio";
import { SectionHeading, StaggerContainer, StaggerItem } from "@/components/animations/TextEffects";
import { SpotlightCard } from "@/components/animations/InteractiveEffects";
import { GradientOrb } from "@/components/effects/BackgroundEffects";

const categoryColors: Record<string, string> = {
  Database: "#47A248",
  "Automation / RPA": "#FA4616",
  "Web Development": "#3178C6",
  "AI/ML": "#FF6F00",
  Cloud: "#FF9900",
  Frontend: "#61DAFB",
};

export function Certificates() {
  return (
    <section id="certificates" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <GradientOrb className="right-0 top-1/4" color="secondary" size={350} />
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-20" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="Certifications"
          title="Professional Certificates"
          description="Industry-recognized certifications that validate my expertise."
        />

        <StaggerContainer
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.1}
        >
          {certificates.map((cert) => {
            const accentColor = categoryColors[cert.category] || "#8B5CF6";

            return (
              <StaggerItem key={cert.id}>
                <SpotlightCard className="rounded-2xl h-full" spotlightColor={`${accentColor}15`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm transition-all duration-500 hover:border-transparent hover:bg-card/70 hover:shadow-2xl"
                  >
                    {/* Top accent gradient bar */}
                    <div
                      className="h-1 w-full transition-all duration-500 group-hover:h-1.5"
                      style={{
                        background: `linear-gradient(90deg, ${accentColor}, ${accentColor}80, transparent)`,
                      }}
                    />

                    <div className="flex flex-1 flex-col p-6">
                      {/* Header: Icon + Category badge */}
                      <div className="mb-5 flex items-start justify-between">
                        <div className="relative">
                          {/* Glow behind icon */}
                          <div
                            className="absolute -inset-1 rounded-xl opacity-0 blur-md transition-all duration-500 group-hover:opacity-50"
                            style={{ background: accentColor }}
                          />
                          <div
                            className="relative flex h-13 w-13 items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg"
                            style={{
                              backgroundColor: `${accentColor}15`,
                              border: `1px solid ${accentColor}30`,
                            }}
                          >
                            <Award
                              className="h-6 w-6 transition-all duration-500 group-hover:scale-110"
                              style={{ color: accentColor }}
                            />
                          </div>
                        </div>

                        {/* Category pill */}
                        <span
                          className="rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition-all duration-300 group-hover:shadow-md"
                          style={{
                            backgroundColor: `${accentColor}12`,
                            color: accentColor,
                            border: `1px solid ${accentColor}25`,
                          }}
                        >
                          {cert.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="mb-2 text-lg font-bold text-foreground leading-snug transition-colors duration-300 group-hover:text-foreground">
                        {cert.title}
                      </h3>

                      {/* Description */}
                      {cert.description && (
                        <p className="mb-4 text-[13px] leading-relaxed text-muted-foreground/80 line-clamp-3">
                          {cert.description}
                        </p>
                      )}

                      {/* Spacer */}
                      <div className="mt-auto" />

                      {/* Meta info */}
                      <div className="mt-4 flex flex-col gap-2.5 rounded-xl bg-muted/20 px-4 py-3 transition-colors duration-300 group-hover:bg-muted/30">
                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <Building2 className="h-3.5 w-3.5 flex-shrink-0" style={{ color: accentColor }} />
                          <span className="font-medium">{cert.organization}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5 flex-shrink-0" style={{ color: accentColor }} />
                          <span className="font-medium">{cert.issueDate}</span>
                        </div>
                      </div>

                      {/* Verified badge */}
                      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground/60">
                        <Sparkles className="h-3 w-3" style={{ color: accentColor }} />
                        <span className="font-medium">Verified Credential</span>
                      </div>
                    </div>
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
