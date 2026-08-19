"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ExternalLink, GitBranch, Search, ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { projects } from "@/data/projects";
import { SectionHeading, StaggerContainer, StaggerItem } from "@/components/animations/TextEffects";
import { SpotlightCard } from "@/components/animations/InteractiveEffects";
import { GradientOrb } from "@/components/effects/BackgroundEffects";
import type { ProjectCategory } from "@/types";

const categories: (ProjectCategory | "All")[] = [
  "All",
  "Full Stack",
  "Web App",
  "AI/ML",
  "Mobile",
  "Data Science",
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <GradientOrb className="-left-40 bottom-0" color="secondary" size={400} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="My Work"
          title="Featured Projects"
          description="A showcase of projects that demonstrate my expertise across the full stack."
        />

        {/* Filters & Search */}
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/20"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-56">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 rounded-full bg-card/40 border-border/40 backdrop-blur-sm text-sm"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + searchQuery}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <StaggerContainer
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              staggerDelay={0.08}
            >
              {filteredProjects.map((project) => (
                <StaggerItem key={project.id}>
                  <SpotlightCard className="rounded-2xl h-full">
                    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm transition-all duration-500 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5">
                      {/* Image / Placeholder */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/8 via-secondary/8 to-accent/8">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-5xl font-black text-primary/10">
                              {project.title.charAt(0)}
                            </span>
                          </div>
                        )}
                        {/* Overlay on hover */}
                        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/60 opacity-0 transition-all duration-500 group-hover:opacity-100">
                          {project.github && project.github !== "#" && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/20"
                              aria-label={`${project.title} GitHub`}
                            >
                              <GitBranch className="h-4 w-4" />
                            </a>
                          )}
                          {project.liveDemo && project.liveDemo !== "#" && (
                            <a
                              href={project.liveDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/20"
                              aria-label={`${project.title} Live Demo`}
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                        {/* Featured badge */}
                        {project.featured && (
                          <div className="absolute top-3 right-3">
                            <Badge className="bg-primary/80 text-white text-[10px] backdrop-blur-sm">Featured</Badge>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="mb-2 text-base font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                          {project.title}
                        </h3>
                        <p className="mb-4 flex-1 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        {/* Tech badges */}
                        <div className="mb-4 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <Badge
                              key={tech}
                              variant="secondary"
                              className="bg-muted/30 text-[10px]"
                            >
                              {tech}
                            </Badge>
                          ))}
                          {project.technologies.length > 4 && (
                            <Badge variant="secondary" className="bg-muted/30 text-[10px]">
                              +{project.technologies.length - 4}
                            </Badge>
                          )}
                        </div>

                        {/* View Details */}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="group/link inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                        >
                          View Case Study
                          <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-muted-foreground text-lg">No projects match your search.</p>
            <p className="text-muted-foreground/60 text-sm mt-2">Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </section>
  );
}
