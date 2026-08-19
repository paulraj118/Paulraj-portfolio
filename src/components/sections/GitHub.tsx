"use client";

import { motion } from "framer-motion";
import { GitBranch, GitPullRequest, Users, ExternalLink, Activity } from "lucide-react";
import { githubStats, personalInfo } from "@/data/portfolio";
import { SectionHeading, AnimatedCounter, StaggerContainer, StaggerItem } from "@/components/animations/TextEffects";
import { FadeIn } from "@/components/animations/FadeIn";
import { SpotlightCard } from "@/components/animations/InteractiveEffects";

export function GitHubSection() {
  const stats = [
    { label: "Repositories", value: githubStats.repositories, icon: GitBranch },
    { label: "Followers", value: githubStats.followers, icon: Users },
    { label: "Contributions", value: githubStats.contributions, icon: Activity },
  ];

  return (
    <section id="github" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          subtitle="Open Source"
          title="GitHub Activity"
          description="My contributions to the open source community."
        />

        {/* Stats Row — 3 Cards */}
        <FadeIn>
          <StaggerContainer className="mb-14 grid grid-cols-1 gap-4 sm:grid-cols-3" staggerDelay={0.08}>
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <SpotlightCard className="rounded-xl h-full">
                  <div className="rounded-xl border border-border/40 bg-card/40 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:bg-card/60 h-full">
                    <stat.icon className="mx-auto mb-3 h-6 w-6 text-primary" />
                    <div className="text-3xl font-bold tracking-tight text-foreground">
                      <AnimatedCounter value={stat.value} />
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </FadeIn>

        {/* Contribution Graph */}
        <FadeIn delay={0.2}>
          <SpotlightCard className="rounded-2xl mb-8">
            <div className="overflow-hidden rounded-2xl border border-border/40 bg-card/40 p-6 backdrop-blur-sm">
              <h3 className="mb-5 text-sm font-semibold text-foreground">Contribution Activity</h3>
              <div className="flex flex-wrap gap-[3px]">
                {githubStats.contributionGraph.map((day, i) => {
                  const intensity = day.count === 0 ? 0 : Math.min(Math.ceil(day.count / 3), 4);
                  const colors = [
                    "bg-muted/20",
                    "bg-primary/20",
                    "bg-primary/35",
                    "bg-primary/55",
                    "bg-primary/80",
                  ];
                  return (
                    <motion.div
                      key={day.date}
                      className={`h-3 w-3 rounded-[3px] ${colors[intensity]} transition-colors`}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.0008, duration: 0.15 }}
                      title={`${day.date}: ${day.count} contributions`}
                    />
                  );
                })}
              </div>
              <div className="mt-4 flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground font-medium">
                Less
                {[0, 1, 2, 3, 4].map((level) => {
                  const colors = [
                    "bg-muted/20",
                    "bg-primary/20",
                    "bg-primary/35",
                    "bg-primary/55",
                    "bg-primary/80",
                  ];
                  return <div key={level} className={`h-3 w-3 rounded-[3px] ${colors[level]}`} />;
                })}
                More
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Recent Activity */}
        <FadeIn delay={0.3}>
          <SpotlightCard className="rounded-2xl">
            <div className="rounded-2xl border border-border/40 bg-card/40 p-6 backdrop-blur-sm">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-foreground">Recent Activity</h3>
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                >
                  View GitHub Profile
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {githubStats.recentActivity.map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-border/30 bg-muted/10 p-3.5 transition-colors hover:bg-muted/20"
                  >
                    <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {activity.type === "push" && <GitBranch className="h-3.5 w-3.5" />}
                      {activity.type === "pr" && <GitPullRequest className="h-3.5 w-3.5" />}
                      {activity.type === "issue" && <Activity className="h-3.5 w-3.5" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground truncate">{activity.message}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {activity.repo} · {activity.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>
      </div>
    </section>
  );
}
