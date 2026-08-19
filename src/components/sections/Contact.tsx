"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  Sparkles,
} from "lucide-react";
import { FaLinkedinIn, FaGithub, FaWhatsapp, FaEnvelope } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { personalInfo } from "@/data/portfolio";
import { SectionHeading } from "@/components/animations/TextEffects";
import { FadeIn } from "@/components/animations/FadeIn";
import { SpotlightCard } from "@/components/animations/InteractiveEffects";
import { GradientOrb } from "@/components/effects/BackgroundEffects";
import type { ContactFormData } from "@/types";

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    // Format WhatsApp message with user details
    const whatsappMessage = `*New Message from Portfolio Website* 🚀%0A%0A` +
      `👤 *Name:* ${encodeURIComponent(formData.name)}%0A` +
      `📧 *Email:* ${encodeURIComponent(formData.email)}%0A` +
      `📱 *Phone:* ${encodeURIComponent(formData.phone || "Not provided")}%0A` +
      `📌 *Subject:* ${encodeURIComponent(formData.subject)}%0A%0A` +
      `💬 *Message:*%0A${encodeURIComponent(formData.message)}`;

    const whatsappUrl = `https://wa.me/918012424220?text=${whatsappMessage}`;

    // Open WhatsApp directly
    window.open(whatsappUrl, "_blank");

    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 6000);
  };

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const socialLinks = [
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
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <GradientOrb className="-left-40 top-0" color="primary" size={400} />
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="Get in Touch"
          title="Let's Work Together"
          description="Have a project in mind? Fill the form below to send a direct WhatsApp message."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact Info */}
          <FadeIn className="lg:col-span-2">
            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: personalInfo.email,
                  href: `mailto:${personalInfo.email}`,
                  color: "primary",
                },
                {
                  icon: FaWhatsapp,
                  label: "WhatsApp / Phone",
                  value: `+91 ${personalInfo.phone}`,
                  href: "https://wa.me/918012424220",
                  color: "secondary",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: personalInfo.location,
                  href: undefined,
                  color: "accent",
                },
              ].map((item) => (
                <SpotlightCard key={item.label} className="rounded-xl">
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 rounded-xl border border-border/40 bg-card/40 p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card/60 hover:shadow-lg"
                    >
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{item.label}</h3>
                        <p className="text-sm text-muted-foreground">{item.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start gap-4 rounded-xl border border-border/40 bg-card/40 p-5 backdrop-blur-sm">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{item.label}</h3>
                        <p className="text-sm text-muted-foreground">{item.value}</p>
                      </div>
                    </div>
                  )}
                </SpotlightCard>
              ))}

              {/* Social Links */}
              <div className="pt-2">
                <h3 className="mb-4 text-sm font-semibold text-foreground">Follow Me</h3>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className={`group relative flex h-10 w-10 items-center justify-center rounded-xl border border-border/40 bg-card/50 text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${social.bgHover}`}
                    >
                      <social.icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-115" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn direction="right" className="lg:col-span-3">
            <SpotlightCard className="rounded-2xl">
              <div className="rounded-2xl border border-border/40 bg-card/40 p-6 backdrop-blur-sm sm:p-8">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex min-h-[400px] flex-col items-center justify-center text-center"
                    >
                      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>
                      <h3 className="mb-2 text-xl font-semibold text-foreground">WhatsApp Chat Opened!</h3>
                      <p className="text-muted-foreground max-w-sm">
                        Your message details have been transferred to WhatsApp. Click Send on WhatsApp to deliver your inquiry.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                            Name *
                          </label>
                          <Input
                            id="name"
                            placeholder="Your name"
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            className={`rounded-xl bg-background/40 h-10 ${errors.name ? "border-destructive" : "border-border/40"}`}
                          />
                          {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                            Email *
                          </label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            className={`rounded-xl bg-background/40 h-10 ${errors.email ? "border-destructive" : "border-border/40"}`}
                          />
                          {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-foreground">
                            Phone
                          </label>
                          <Input
                            id="phone"
                            placeholder="+91 8012424220"
                            value={formData.phone}
                            onChange={(e) => handleChange("phone", e.target.value)}
                            className="rounded-xl bg-background/40 border-border/40 h-10"
                          />
                        </div>
                        <div>
                          <label htmlFor="subject" className="mb-2 block text-sm font-medium text-foreground">
                            Subject *
                          </label>
                          <Input
                            id="subject"
                            placeholder="Project inquiry"
                            value={formData.subject}
                            onChange={(e) => handleChange("subject", e.target.value)}
                            className={`rounded-xl bg-background/40 h-10 ${errors.subject ? "border-destructive" : "border-border/40"}`}
                          />
                          {errors.subject && <p className="mt-1.5 text-xs text-destructive">{errors.subject}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                          Message *
                        </label>
                        <Textarea
                          id="message"
                          placeholder="Tell me about your project or inquiry..."
                          rows={5}
                          value={formData.message}
                          onChange={(e) => handleChange("message", e.target.value)}
                          className={`rounded-xl bg-background/40 resize-none ${errors.message ? "border-destructive" : "border-border/40"}`}
                        />
                        {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full rounded-full bg-gradient-to-r from-emerald-500 via-primary to-secondary text-white shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:scale-[1.02]"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Opening WhatsApp...
                          </>
                        ) : (
                          <>
                            <FaWhatsapp className="mr-2 h-4 w-4" />
                            Send Message via WhatsApp
                          </>
                        )}
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
