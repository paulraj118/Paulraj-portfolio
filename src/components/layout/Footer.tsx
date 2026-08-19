"use client";

import Link from "next/link";
import {
  Heart,
  Sparkles,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { FaLinkedinIn, FaGithub, FaWhatsapp, FaEnvelope } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { NAV_LINKS } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialButtons = [
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      href: "https://www.linkedin.com/in/paulraj-p-238402293",
      color: "#0A66C2",
      bgHover: "hover:bg-[#0A66C2]/15 hover:border-[#0A66C2]/40 hover:text-[#0A66C2] hover:shadow-[#0A66C2]/20",
    },
    {
      name: "GitHub",
      icon: FaGithub,
      href: "https://github.com/paulraj118",
      color: "#8B5CF6",
      bgHover: "hover:bg-[#8B5CF6]/15 hover:border-[#8B5CF6]/40 hover:text-[#8B5CF6] hover:shadow-[#8B5CF6]/20",
    },
    {
      name: "Email",
      icon: FaEnvelope,
      href: "mailto:paulraj112003@gmail.com",
      color: "#EA4335",
      bgHover: "hover:bg-[#EA4335]/15 hover:border-[#EA4335]/40 hover:text-[#EA4335] hover:shadow-[#EA4335]/20",
    },
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      href: "https://wa.me/918012424220",
      color: "#25D366",
      bgHover: "hover:bg-[#25D366]/15 hover:border-[#25D366]/40 hover:text-[#25D366] hover:shadow-[#25D366]/20",
    },
  ];

  return (
    <footer className="relative border-t border-border/40 bg-card/20 backdrop-blur-xl">
      {/* Decorative gradient blur background */}
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-30" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Main Footer Content */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand & Socials Column */}
          <div className="space-y-5 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Full-Stack Web Developer & Data Science Graduate creating high-performance, modern web applications.
            </p>

            {/* Social Icons Row with Brand Glow */}
            <div className="flex items-center gap-3 pt-2">
              {socialButtons.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className={`group relative flex h-10 w-10 items-center justify-center rounded-xl border border-border/50 bg-card/60 text-muted-foreground shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${item.bgHover}`}
                >
                  <item.icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-115" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              More
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#certificates"
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary hover:translate-x-1 inline-block"
                >
                  Certificates
                </a>
              </li>
              <li>
                <a
                  href="#github"
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary hover:translate-x-1 inline-block"
                >
                  GitHub Activity
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary hover:translate-x-1 inline-block"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  Download Resume
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group flex items-center gap-2.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <Mail className="h-3.5 w-3.5" />
                  </div>
                  <span className="truncate">{personalInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918012424220"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-[#25D366]"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#25D366]/10 text-[#25D366] transition-transform group-hover:scale-110">
                    <Phone className="h-3.5 w-3.5" />
                  </div>
                  <span>+91 {personalInfo.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <span className="leading-snug">{personalInfo.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/30 py-6 sm:flex-row">
          <p className="text-xs text-muted-foreground/70">
            &copy; {currentYear} <span className="font-semibold text-foreground">{personalInfo.name}</span>. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground/70">
            Crafted with{" "}
            <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500 animate-pulse" />
            using Next.js & TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
