"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/portfolio";
import { SectionHeading } from "@/components/animations/TextEffects";
import { GradientOrb } from "@/components/effects/BackgroundEffects";

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent((prev) => {
        const next = prev + dir;
        if (next < 0) return testimonials.length - 1;
        if (next >= testimonials.length) return 0;
        return next;
      });
    },
    []
  );

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const testimonial = testimonials[current];

  return (
    <section id="testimonials" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <GradientOrb className="-left-40 bottom-1/4" color="primary" size={400} />

      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="Testimonials"
          title="What People Say"
          description="Feedback from colleagues, clients, and students I've worked with."
        />

        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 80 : -80, filter: "blur(8px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: direction > 0 ? -80 : 80, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
              className="rounded-2xl border border-border/40 bg-card/40 p-8 backdrop-blur-sm sm:p-12"
            >
              {/* Quote icon */}
              <Quote className="mb-8 h-10 w-10 text-primary/15" />

              {/* Review */}
              <blockquote className="mb-10 text-lg leading-relaxed text-foreground/90 sm:text-xl lg:text-2xl font-light">
                &ldquo;{testimonial.review}&rdquo;
              </blockquote>

              {/* Rating */}
              <div className="mb-8 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < testimonial.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground/20"
                    }`}
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-base font-bold text-white shadow-lg shadow-primary/20">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-[15px]">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              onClick={() => paginate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/40 bg-card/40 text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:text-primary hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-400 ${
                    i === current ? "w-8 bg-gradient-to-r from-primary to-secondary" : "w-1.5 bg-muted-foreground/20 hover:bg-muted-foreground/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/40 bg-card/40 text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:text-primary hover:scale-110"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
