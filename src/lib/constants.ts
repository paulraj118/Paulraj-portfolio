import type { NavLink } from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const SECTION_IDS = {
  hero: "home",
  about: "about",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  certificates: "certificates",
  achievements: "achievements",
  services: "services",
  github: "github",
  techStack: "tech-stack",
  testimonials: "testimonials",
  blog: "blog",
  resume: "resume",
  gallery: "gallery",
  contact: "contact",
} as const;

export const ANIMATION_DURATION = 0.6;
export const STAGGER_DELAY = 0.1;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const THEME_COLORS = {
  primary: "#2563EB",
  secondary: "#7C3AED",
  accent: "#10B981",
  background: {
    dark: "#0F172A",
    light: "#F8FAFC",
  },
  text: {
    dark: "#F8FAFC",
    light: "#0F172A",
  },
} as const;
