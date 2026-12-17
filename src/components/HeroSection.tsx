"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { RESUME } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";
import { LiquidCard } from "./LiquidCard";
import { AnimatedCounter } from "./AnimatedCounter";
import { MailBoxButton } from "./MailBoxButton";
import { ScrambleText } from "./ScrambleText";
import { MagneticWrapper } from "./MagneticWrapper";
import { useMotionPreferences } from "./MotionPreferencesContext";
import { ResumeModal } from "./ResumeModal";

const HERO_TAGLINES = [
  `Frontend Developer · ${RESUME.profile.experienceYears} Years`,
  "React.js · Next.js SSR Architect",
  "React Native · FinTech & ESG",
  "White-Label Multi-Tenancy",
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeTabId, setActiveTabId] = useState<string>(RESUME.heroSpotlightTabs[0].id);
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { isMotionPaused } = useMotionPreferences();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });
  const leftY = useTransform(smoothScroll, [0, 1], [0, -48]);
  const leftOpacity = useTransform(smoothScroll, [0, 0.85, 1], [1, 0.92, 0.35]);
  const rightY = useTransform(smoothScroll, [0, 1], [0, -88]);
  const rightRotateX = useTransform(smoothScroll, [0, 1], [0, 7]);
  const rightScale = useTransform(smoothScroll, [0, 1], [1, 0.94]);
  const metricsY = useTransform(smoothScroll, [0, 1], [0, -24]);

  useEffect(() => {
    if (isMotionPaused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % HERO_TAGLINES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isMotionPaused]);

  const currentTab =
    RESUME.heroSpotlightTabs.find((t) => t.id === activeTabId) ??
    RESUME.heroSpotlightTabs[0];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20"
    >
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Kinetic Typography & Narrative */}
          <motion.div
            style={isMotionPaused ? undefined : { y: leftY, opacity: leftOpacity }}
            className="lg:col-span-7 flex flex-col items-start gap-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]">
                <span
                  aria-hidden="true"
                  className="pulse-ring-beacon h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"
                />
                <ScrambleText text={HERO_TAGLINES[taglineIndex]} durationMs={550} />
              </span>
              <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                <span>{RESUME.profile.location}</span>
              </span>
            </motion.div>

            <div className="space-y-3">
              <h1
                id="main-heading"
                tabIndex={-1}
                className="font-display font-extrabold tracking-tight leading-[1.06] text-[clamp(2.25rem,5.2vw,4.25rem)] text-[var(--text-primary)]"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    Hi, I&apos;m{" "}
                    <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                      {RESUME.profile.name}
                    </span>
                    .
                  </motion.span>
                </span>
                <span className="block overflow-hidden mt-1">
                  <motion.span
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="block text-[clamp(1.5rem,3.4vw,2.7rem)] font-bold text-[var(--text-secondary)]"
                  >
                    Architecting Scalable Web &amp; Mobile Apps.
                  </motion.span>
                </span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              {RESUME.profile.summary[0]}
            </motion.p>

            {/* Primary Stack Chips */}
            <motion.ul
              aria-label="Core technologies"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap gap-2"
            >
              {RESUME.profile.headlineRoles.map((tech, idx) => (
                <motion.li
                  key={tech}
                  initial={{ opacity: 0, scale: 0.9, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.24 + idx * 0.05 }}
                  whileHover={{ y: -2, scale: 1.04 }}
                  className="liquid-pill rounded-full px-3.5 py-1 text-xs sm:text-sm font-mono font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.44 }}
                whileHover={{ y: -2, scale: 1.04 }}
                className="liquid-pill rounded-full px-3.5 py-1 text-xs sm:text-sm font-mono font-medium text-[var(--accent-cyan)]"
              >
                AI Integration
              </motion.li>
            </motion.ul>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto"
            >
              <MagneticWrapper strength={0.22}>
                <a
                  href="#projects"
                  className="touch-target group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(14,165,233,0.55)] transition-all hover:scale-[1.02] hover:shadow-[0_16px_36px_-6px_rgba(14,165,233,0.7)] active:scale-[0.98]"
                >
                  <span>Explore Flagship Work</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <MailBoxButton className="touch-target liquid-glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
                  <Mail aria-hidden="true" className="h-4 w-4 text-[var(--accent-cyan)]" />
                  <span>{RESUME.profile.email}</span>
                </MailBoxButton>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <a
                  href={RESUME.profile.phoneHref}
                  onClick={() => trackEvent("phone_clicked", { location: "hero" })}
                  className="touch-target liquid-glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-[var(--accent-emerald)]" />
                  <span>{RESUME.profile.phone}</span>
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <button
                  type="button"
                  onClick={() => {
                    setResumeOpen(true);
                    trackEvent("resume_viewed", { format: "pdf", source: "hero" });
                  }}
                  className="touch-target liquid-glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <FileText aria-hidden="true" className="h-4 w-4 text-[var(--accent-violet)]" />
                  <span>View Resume</span>
                </button>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <a
                  href={RESUME.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("linkedin_clicked", { location: "hero" })}
                  className="touch-target liquid-pill inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </MagneticWrapper>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Liquid Glass Architecture Spotlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24, rotateX: 8 }}
            animate={
              isMotionPaused
                ? { opacity: 1, scale: 1, y: 0, rotateX: 0 }
                : { opacity: 1, scale: 1, y: [0, -6, 0], rotateX: 0 }
            }
            transition={{
              opacity: { duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] },
              rotateX: { duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] },
              y: isMotionPaused
                ? { duration: 0.6, delay: 0.18 }
                : { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            style={
              isMotionPaused
                ? { transformPerspective: 1000 }
                : {
                    y: rightY,
                    rotateX: rightRotateX,
                    scale: rightScale,
                    transformPerspective: 1000,
                  }
            }
            className="lg:col-span-5"
          >
            <LiquidCard
              strong
              interactiveTilt
              shimmerSweep
              glowColor="rgba(56, 189, 248, 0.28)"
              className="rounded-3xl p-5 sm:p-6"
            >
              {/* Decorative refractive glass header bar */}
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--hairline-border)]">
                <div className="flex items-center gap-2">
                  <Layers aria-hidden="true" className="h-4 w-4 text-[var(--accent-cyan)]" />
                  <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                    Production Spotlight
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--pill-amber-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-amber)] border border-[var(--pill-amber-border)]">
                  <Award aria-hidden="true" className="h-3 w-3" />
                  2× Star of the Month
                </span>
              </div>

              {/* Interactive Domain Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Production domain highlights"
                className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl p-1.5 liquid-pill"
              >
                {RESUME.heroSpotlightTabs.map((tab) => {
                  const selected = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveTabId(tab.id);
                        trackEvent("hero_spotlight_switched", {
                          tab_id: tab.id,
                          project: tab.project,
                        });
                      }}
                      className={`relative rounded-xl px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                        selected
                          ? "font-bold text-[var(--text-primary)]"
                          : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-tab-indicator"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="liquid-tab-active absolute inset-0 z-0 rounded-xl"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Tab Body */}
              <div className="mt-5 min-h-[210px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
                        {currentTab.project}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {currentTab.badge}
                      </span>
                    </div>

                    <h2 className="font-display text-lg sm:text-xl font-bold leading-snug text-[var(--text-primary)]">
                      {currentTab.title}
                    </h2>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {currentTab.description}
                    </p>

                    <ul className="pt-1 flex flex-wrap gap-2">
                      {currentTab.stats.map((stat) => (
                        <li
                          key={stat}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-chip)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] border border-[var(--hairline-border)]"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-[var(--accent-emerald)] shrink-0"
                          />
                          <span>{stat}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 pt-4 border-t border-[var(--hairline-border)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-violet)]" />
                    FinTech · ESG · Insurance
                  </span>
                  <a
                    href="#projects"
                    className="font-semibold text-[var(--accent-cyan)] hover:underline inline-flex items-center gap-1"
                  >
                    View Projects <ArrowRight aria-hidden="true" className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </LiquidCard>
          </motion.div>
        </div>

        {/* Animated Impact Metrics Bento Strip */}
        <motion.div
          style={isMotionPaused ? undefined : { y: metricsY }}
          className="mt-10 sm:mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          {RESUME.metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 24, rotateX: 10, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 22,
                delay: index * 0.08,
              }}
              style={{ transformPerspective: 900 }}
            >
              <LiquidCard shimmerSweep className="rounded-2xl p-4 sm:p-5 h-full">
                <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                </div>
                <div className="mt-1 text-xs sm:text-sm font-semibold text-[var(--accent-cyan)]">
                  {metric.label}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {metric.detail}
                </div>
              </LiquidCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        source="hero"
      />
    </section>
  );
}
