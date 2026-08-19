"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  Target,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FadeIn } from "@/components/animations/FadeIn";
import { BlobAnimation } from "@/components/effects/BackgroundEffects";
import type { Project } from "@/types";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="relative min-h-screen">
      <BlobAnimation />

      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background pb-16 pt-24 sm:pt-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Back */}
            <Link
              href="/#projects"
              className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Link>

            {/* Category & Date */}
            <div className="mb-4 flex items-center gap-3">
              <Badge className="bg-primary/10 text-primary">{project.category}</Badge>
              <span className="text-sm text-muted-foreground">{project.date}</span>
            </div>

            {/* Title */}
            <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            {/* Description */}
            <p className="mb-8 max-w-3xl text-lg text-muted-foreground leading-relaxed">
              {project.longDescription}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              {project.liveDemo && (
                <Button
                  className="rounded-full bg-gradient-to-r from-primary to-secondary text-white"
                  render={<a href={project.liveDemo} target="_blank" rel="noopener noreferrer" />}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </Button>
              )}
              {project.github && (
                <Button variant="outline" className="rounded-full" render={<a href={project.github} target="_blank" rel="noopener noreferrer" />}>
                  <GitBranch className="mr-2 h-4 w-4" />
                  Source Code
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Image Banner */}
      {project.image && (
        <div className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/40 shadow-2xl">
              <img
                src={project.image}
                alt={project.title}
                className="w-full max-h-[480px] object-cover object-center"
              />
            </div>
          </FadeIn>
        </div>
      )}

      {/* Content */}
      <div className="mx-auto max-w-5xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {/* Tech Stack */}
          <FadeIn>
            <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
              <Layers className="h-5 w-5 text-primary" />
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="bg-primary/5 text-primary px-3 py-1.5 text-sm"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </FadeIn>

          <Separator className="bg-border/50" />

          {/* Problem & Solution */}
          <div className="grid gap-8 lg:grid-cols-2">
            <FadeIn>
              <div className="rounded-xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <Target className="h-5 w-5 text-red-400" />
                  Problem Statement
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <div className="rounded-xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                  <Lightbulb className="h-5 w-5 text-yellow-400" />
                  Solution
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Architecture */}
          {project.architecture && (
            <FadeIn>
              <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                <Layers className="h-5 w-5 text-secondary" />
                Architecture
              </h2>
              <div className="rounded-xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm">
                <p className="text-muted-foreground leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            </FadeIn>
          )}

          {/* Features */}
          <FadeIn>
            <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
              <CheckCircle2 className="h-5 w-5 text-accent" />
              Key Features
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-lg border border-border/30 bg-card/30 p-4 backdrop-blur-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Challenges */}
          {project.challenges.length > 0 && (
            <FadeIn>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
                <AlertTriangle className="h-5 w-5 text-yellow-400" />
                Challenges
              </h2>
              <div className="space-y-3">
                {project.challenges.map((challenge) => (
                  <div
                    key={challenge}
                    className="flex items-start gap-3 rounded-lg border border-border/30 bg-card/30 p-4 backdrop-blur-sm"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-yellow-400" />
                    <span className="text-sm text-muted-foreground">{challenge}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}

          {/* Results */}
          {project.results.length > 0 && (
            <FadeIn>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
                <BarChart3 className="h-5 w-5 text-primary" />
                Results & Impact
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.results.map((result) => (
                  <div
                    key={result}
                    className="rounded-xl border border-primary/20 bg-primary/5 p-5 backdrop-blur-sm"
                  >
                    <p className="text-sm font-medium text-foreground">{result}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}

          {/* Lessons Learned */}
          {project.lessonsLearned.length > 0 && (
            <FadeIn>
              <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">
                <Lightbulb className="h-5 w-5 text-accent" />
                Lessons Learned
              </h2>
              <div className="space-y-3">
                {project.lessonsLearned.map((lesson) => (
                  <div
                    key={lesson}
                    className="flex items-start gap-3 rounded-lg border border-border/30 bg-card/30 p-4 backdrop-blur-sm"
                  >
                    <Lightbulb className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                    <span className="text-sm text-muted-foreground">{lesson}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}

          {/* Navigation */}
          <div className="flex justify-center pt-8">
            <Button variant="outline" className="rounded-full" render={<Link href="/#projects" />}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to All Projects
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
