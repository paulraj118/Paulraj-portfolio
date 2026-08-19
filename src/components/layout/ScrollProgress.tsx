"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";
import { motion } from "framer-motion";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px]"
      style={{ scaleX: progress / 100, transformOrigin: "left" }}
    >
      <div className="h-full w-full bg-gradient-to-r from-primary via-secondary to-accent" />
    </motion.div>
  );
}
