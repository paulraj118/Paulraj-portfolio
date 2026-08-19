"use client";

import {
  Globe,
  Brain,
  Cpu,
  Palette,
  BookOpen,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import { services } from "@/data/portfolio";
import { SectionHeading, StaggerContainer, StaggerItem } from "@/components/animations/TextEffects";
import { SpotlightCard } from "@/components/animations/InteractiveEffects";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Brain,
  Cpu,
  Palette,
  BookOpen,
  BarChart3,
};

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="What I Offer"
          title="Services"
          description="End-to-end solutions tailored to your needs, from concept to deployment."
        />

        <StaggerContainer
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.08}
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <StaggerItem key={service.id}>
                <SpotlightCard
                  className="rounded-2xl h-full"
                  spotlightColor={`${service.color}12`}
                >
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/40 bg-card/40 p-7 backdrop-blur-sm transition-all duration-500 hover:border-primary/20 hover:bg-card/60 hover:shadow-xl hover:shadow-primary/5">
                    {/* Icon */}
                    <div
                      className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${service.color}12` }}
                    >
                      <Icon className="h-6 w-6" style={{ color: service.color }} />
                    </div>

                    {/* Content */}
                    <h3 className="relative z-10 mb-3 text-base font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="relative z-10 mb-6 flex-1 text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="relative z-10 mb-6 space-y-2.5">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <span
                            className="h-1 w-1 rounded-full flex-shrink-0"
                            style={{ backgroundColor: service.color }}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <a
                      href="#contact"
                      className="group/link relative z-10 mt-auto inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200"
                      style={{ color: service.color }}
                    >
                      Get Started
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
