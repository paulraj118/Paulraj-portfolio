"use client";

import { motion } from "framer-motion";

interface BlobAnimationProps {
  className?: string;
}

export function BlobAnimation({ className }: BlobAnimationProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className || ""}`} aria-hidden="true">
      {/* Primary blob — larger, softer */}
      <motion.div
        className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-primary/15 blur-[120px]"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 100, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary blob */}
      <motion.div
        className="absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-[120px]"
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 100, -50, 0],
          scale: [1, 0.85, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Accent blob */}
      <motion.div
        className="absolute -bottom-20 left-1/3 h-[400px] w-[400px] rounded-full bg-accent/8 blur-[120px]"
        animate={{
          x: [0, 80, -100, 0],
          y: [0, -60, 30, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

export function FloatingShapes({ className }: { className?: string }) {
  const shapes = [
    { size: 60, x: "10%", y: "20%", duration: 18, delay: 0 },
    { size: 40, x: "80%", y: "15%", duration: 22, delay: 2 },
    { size: 50, x: "70%", y: "70%", duration: 25, delay: 4 },
    { size: 35, x: "20%", y: "75%", duration: 20, delay: 1 },
    { size: 45, x: "50%", y: "40%", duration: 28, delay: 3 },
  ];

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className || ""}`} aria-hidden="true">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-xl border border-white/[0.04] bg-white/[0.015]"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 180, 360],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export function GradientOrb({
  className,
  color = "primary",
  size = 400,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  const colorMap: Record<string, string> = {
    primary: "bg-primary/20",
    secondary: "bg-secondary/15",
    accent: "bg-accent/12",
  };

  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full blur-[150px] ${colorMap[color] || colorMap.primary} ${className || ""}`}
      style={{ width: size, height: size }}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.5, 0.7, 0.5],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      aria-hidden="true"
    />
  );
}
