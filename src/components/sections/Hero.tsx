"use client";

import { motion } from "framer-motion";
import {
  Download,
  ArrowRight,
  ChevronDown,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/portfolio";
import { ParticleBackground } from "@/components/effects/ParticleBackground";
import { BlobAnimation } from "@/components/effects/BackgroundEffects";
import { TypeWriter } from "@/components/animations/TextEffects";
import { MagneticButton } from "@/components/animations/InteractiveEffects";
import { useMousePosition } from "@/hooks/useMousePosition";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, delay, ease: [0.25, 0.4, 0.25, 1] as const },
});

export function Hero() {
  const mouse = useMousePosition();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background Effects */}
      <ParticleBackground />
      <BlobAnimation />

      {/* Mesh gradient overlay */}
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />

      {/* Mouse parallax grid overlay */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        animate={{
          x: (mouse.x - (typeof window !== "undefined" ? window.innerWidth / 2 : 0)) * 0.015,
          y: (mouse.y - (typeof window !== "undefined" ? window.innerHeight / 2 : 0)) * 0.015,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0 }}
      />

      {/* Radial gradient vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--background)_70%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">


          {/* Name — tighter tracking, bigger scale */}
          <motion.div {...fadeUp(0.15)}>
            <h1 className="mb-6">
              <span className="block text-foreground/80 text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight mb-3">
                Hi, I&apos;m
              </span>
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-bold" style={{ letterSpacing: "-0.05em", lineHeight: 1 }}>
                {personalInfo.name}
              </span>
            </h1>
          </motion.div>

          {/* Typing Roles */}
          <motion.div
            {...fadeUp(0.3)}
            className="mb-8 flex items-center gap-3 text-xl sm:text-2xl md:text-3xl"
          >
            <Sparkles className="h-5 w-5 text-primary/60 sm:h-6 sm:w-6" />
            <TypeWriter
              words={personalInfo.roles}
              className="font-semibold text-foreground/90"
              speed={70}
              deleteSpeed={40}
              pauseTime={2500}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            {...fadeUp(0.4)}
            className="mb-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
          >
            {personalInfo.description}
          </motion.p>

          {/* Location */}
          <motion.div
            {...fadeUp(0.5)}
            className="mb-10 flex items-center gap-2 text-sm text-muted-foreground/80"
          >
            <MapPin className="h-3.5 w-3.5" />
            {personalInfo.location}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            {...fadeUp(0.6)}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton strength={0.15}>
              <Button
                size="lg"
                className="relative rounded-full bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] px-8 text-white shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all duration-500 hover:scale-105 hover:bg-right"
                render={<a href="#contact" />}
              >
                Hire Me
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </MagneticButton>

            <MagneticButton strength={0.15}>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-border/40 bg-background/40 px-8 backdrop-blur-xl hover:bg-muted/40 hover:border-primary/30 transition-all duration-300 hover:scale-105"
                render={<a href="/resume.pdf" download />}
              >
                <Download className="mr-2 h-4 w-4" />
                Resume
              </Button>
            </MagneticButton>

            <MagneticButton strength={0.15}>
              <Button
                size="lg"
                variant="ghost"
                className="rounded-full px-8 hover:bg-muted/30 transition-all duration-300 hover:scale-105"
                render={<a href="#projects" />}
              >
                View Projects
              </Button>
            </MagneticButton>
          </motion.div>


        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground/60 hover:text-muted-foreground transition-colors duration-300"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          aria-label="Scroll to About section"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] font-medium">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.a>
      </motion.div>
    </section>
  );
}
