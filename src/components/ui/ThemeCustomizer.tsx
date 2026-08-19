"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

const ACCENT_COLORS = [
  { name: "Blue", primary: "#2563EB", secondary: "#7C3AED" },
  { name: "Purple", primary: "#7C3AED", secondary: "#EC4899" },
  { name: "Emerald", primary: "#10B981", secondary: "#06B6D4" },
  { name: "Pink", primary: "#EC4899", secondary: "#7C3AED" },
  { name: "Cyan", primary: "#06B6D4", secondary: "#2563EB" },
];

export function ThemeCustomizer() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState("Blue");

  const applyTheme = (colorName: string) => {
    const color = ACCENT_COLORS.find(c => c.name === colorName) || ACCENT_COLORS[0];
    const root = document.documentElement;
    root.style.setProperty("--primary", color.primary);
    root.style.setProperty("--secondary", color.secondary);
    root.style.setProperty("--accent", color.primary);
    root.style.setProperty("--ring", color.primary);
    root.style.setProperty("--gradient-start", color.primary);
    root.style.setProperty("--gradient-end", color.secondary);
    root.style.setProperty("--glow-color", color.primary);
  };

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-accent");
    if (saved && ACCENT_COLORS.some(c => c.name === saved)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedColor(saved);
      applyTheme(saved);
    } else {
      applyTheme("Blue");
    }
  }, []);

  const handleSelect = (colorName: string) => {
    setSelectedColor(colorName);
    localStorage.setItem("portfolio-accent", colorName);
    applyTheme(colorName);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 20, scale: 0.9, filter: "blur(10px)" }}
            transition={{ duration: 0.3, type: "spring", bounce: 0.25 }}
            className="absolute bottom-16 left-0 mb-4 w-[22rem] overflow-hidden rounded-3xl border border-border/50 bg-background/70 p-6 shadow-[0_0_40px_-10px_rgba(0,0,0,0.3)] backdrop-blur-2xl supports-[backdrop-filter]:bg-background/40"
          >
            {/* Glossy highlight effect on top */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold tracking-wide">Appearance</h3>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1.5 hover:bg-muted/80 transition-colors"
                aria-label="Close customizer"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
            
            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-semibold text-muted-foreground mb-4 uppercase tracking-[0.15em]">Accent Color</p>
                <div className="flex justify-between gap-2">
                  {ACCENT_COLORS.map((color) => {
                    const isSelected = selectedColor === color.name;
                    return (
                      <div key={color.name} className="flex flex-col items-center gap-2">
                        <button
                          onClick={() => handleSelect(color.name)}
                          className={cn(
                            "relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full transition-all duration-300",
                            "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                            isSelected 
                              ? "scale-110 shadow-lg ring-2 ring-primary ring-offset-2 ring-offset-background" 
                              : "hover:scale-105 hover:shadow-md opacity-80 hover:opacity-100"
                          )}
                          style={{
                            backgroundColor: color.primary,
                            boxShadow: isSelected ? `0 0 20px -2px ${color.primary}` : "none",
                          }}
                          aria-label={`${color.name} accent color, ${isSelected ? "selected" : "unselected"}`}
                          title={color.name}
                        >
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                              <Check className="h-5 w-5 text-white" strokeWidth={3} />
                            </motion.div>
                          )}
                        </button>
                        <span className={cn(
                          "text-[10px] font-medium transition-colors", 
                          isSelected ? "text-foreground" : "text-muted-foreground"
                        )}>
                          {color.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative group">
        <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-primary to-secondary opacity-50 blur group-hover:opacity-100 transition duration-500 animate-pulse" />
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-background border border-border/50 text-foreground shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label="Toggle theme customizer"
        >
          <Palette className={cn("h-5 w-5 transition-transform duration-500 text-primary", isOpen && "rotate-90")} />
        </button>
      </div>
    </div>
  );
}
