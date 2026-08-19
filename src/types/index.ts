// ============================================
// Portfolio Website — TypeScript Type Definitions
// ============================================

import type { IconType } from "react-icons";

export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  roles: string[];
  description: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  avatar: string;
  resume: string;
  social: SocialLinks;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram: string;
  twitter: string;
  email: string;
}

export interface Skill {
  name: string;
  icon: IconType;
  category: SkillCategory;
  proficiency: number; // 0-100
  yearsOfExperience: number;
  color: string;
}

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "AI & ML"
  | "Cloud & DevOps"
  | "Mobile"
  | "UI/UX"
  | "Tools";

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  startDate: string;
  endDate: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  logo?: string;
  type: "work" | "freelance" | "internship";
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  screenshots: string[];
  category: ProjectCategory;
  technologies: string[];
  features: string[];
  github: string;
  liveDemo: string;
  problemStatement: string;
  solution: string;
  architecture: string;
  challenges: string[];
  results: string[];
  lessonsLearned: string[];
  featured: boolean;
  date: string;
}

export type ProjectCategory =
  | "Web App"
  | "AI/ML"
  | "Mobile"
  | "Data Science"
  | "Full Stack"
  | "API"
  | "Open Source";

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  image: string;
  category: string;
  description?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  year: string;
  cgpa: string;
  achievements: string[];
  logo?: string;
}

export interface Achievement {
  id: string;
  label: string;
  value: number;
  suffix: string;
  icon: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  rating: number;
  review: string;
  type: "student" | "client" | "colleague";
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  image: string;
  date: string;
  readTime: string;
  author: string;
}

export interface GitHubStats {
  repositories: number;
  followers: number;
  following: number;
  stars: number;
  contributions: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  contributionGraph: { date: string; count: number }[];
  recentActivity: { type: string; repo: string; date: string; message: string }[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface NavLink {
  label: string;
  href: string;
  icon?: string;
}

export interface TechStackItem {
  name: string;
  icon: string;
  category: string;
  color: string;
  url: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: string;
  description: string;
}
