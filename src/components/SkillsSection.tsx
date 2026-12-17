"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  Bot,
  Code2,
  Database,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { RESUME, type SkillCategory } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";
import { LiquidCard } from "./LiquidCard";
import { useMotionPreferences } from "./MotionPreferencesContext";

const ACCENT_STYLES: Record<
  SkillCategory["accent"],
  { glow: string; badge: string; icon: typeof Code2 }
> = {
  cyan: {
    glow: "rgba(56, 189, 248, 0.24)",
    badge: "text-[var(--accent-cyan)] bg-[var(--pill-cyan-bg)] border-[var(--pill-cyan-border)]",
    icon: Code2,
  },
  violet: {
    glow: "rgba(167, 139, 250, 0.24)",
    badge: "text-[var(--accent-violet)] bg-[var(--pill-violet-bg)] border-[var(--pill-violet-border)]",
    icon: Database,
  },
  emerald: {
    glow: "rgba(52, 211, 153, 0.24)",
    badge: "text-[var(--accent-emerald)] bg-[var(--pill-emerald-bg)] border-[var(--pill-emerald-border)]",
    icon: Smartphone,
  },
  amber: {
    glow: "rgba(251, 191, 36, 0.22)",
    badge: "text-[var(--accent-amber)] bg-[var(--pill-amber-bg)] border-[var(--pill-amber-border)]",
    icon: ShieldCheck,
  },
  blue: {
    glow: "rgba(96, 165, 250, 0.24)",
    badge: "text-[var(--accent-cyan)] bg-[var(--pill-cyan-bg)] border-[var(--pill-cyan-border)]",
    icon: Bot,
  },
  rose: {
    glow: "rgba(251, 113, 133, 0.24)",
    badge: "text-[var(--accent-violet)] bg-[var(--pill-violet-bg)] border-[var(--pill-violet-border)]",
    icon: Code2,
  },
};

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const { isMotionPaused } = useMotionPreferences();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 28 });
  const gridY = useTransform(smoothProgress, [0, 0.22, 0.82, 1], [36, 0, 0, -22]);
  const gridScale = useTransform(smoothProgress, [0, 0.22, 0.82, 1], [0.96, 1, 1, 0.98]);
  const gridRotateX = useTransform(smoothProgress, [0, 0.22, 0.82, 1], [6, 0, 0, -3]);

  const visibleCategories =
    selectedCategory === "all"
      ? RESUME.skillCategories
      : RESUME.skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20"
    >
      <div className="w-full">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8 sm:mb-10"
        >
          <div className="space-y-2.5">
            <span className="liquid-pill inline-flex items-center rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
              Core Technical Skills
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Full-Spectrum Frontend Engineering
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
              From SSR web platforms and multi-tenant SaaS architectures to native mobile releases and automated SonarQube quality pipelines.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 liquid-pill rounded-2xl p-1.5 self-start"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                trackEvent("skills_filtered", { category: "all" });
              }}
              aria-pressed={selectedCategory === "all"}
              className={`relative rounded-xl px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "font-bold text-[var(--text-primary)]"
                  : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {selectedCategory === "all" && (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="liquid-tab-active absolute inset-0 z-0 rounded-xl"
                />
              )}
              <span className="relative z-10">All</span>
            </button>

            {RESUME.skillCategories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    trackEvent("skills_filtered", { category: cat.id });
                  }}
                  aria-pressed={active}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                    active
                      ? "font-bold text-[var(--text-primary)]"
                      : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="liquid-tab-active absolute inset-0 z-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Skills Bento Cards */}
        <motion.div
          layout
          style={
            isMotionPaused
              ? undefined
              : {
                  y: gridY,
                  scale: gridScale,
                  rotateX: gridRotateX,
                  transformPerspective: 1100,
                }
          }
          className={`grid gap-4 sm:gap-5 ${
            visibleCategories.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat, idx) => {
              const style = ACCENT_STYLES[cat.accent];
              const Icon = style.icon;
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 24, rotateX: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -12 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformPerspective: 1000 }}
                  className={
                    selectedCategory === "all" && idx === 0
                      ? "md:col-span-2 lg:col-span-1"
                      : ""
                  }
                >
                  <LiquidCard
                    interactiveTilt
                    shimmerSweep
                    glowColor={style.glow}
                    className="scroll-reveal-card rounded-3xl p-5 sm:p-6 h-full"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border ${style.badge}`}
                      >
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {cat.items.length} tools
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">
                      {cat.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cat.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {cat.items.map((skill, chipIdx) => (
                        <motion.li
                          key={skill}
                          initial={{ opacity: 0, scale: 0.9, y: 6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: Math.min(chipIdx * 0.03, 0.35),
                          }}
                          whileHover={{ y: -2, scale: 1.05 }}
                          className="liquid-pill rounded-full px-3 py-1 text-xs font-medium text-[var(--text-primary)] cursor-default"
                        >
                          {skill}
                        </motion.li>
                      ))}
                    </ul>
                  </LiquidCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
