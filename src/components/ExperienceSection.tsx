"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Terminal,
  Trophy,
} from "lucide-react";
import { RESUME } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";
import { LiquidCard } from "./LiquidCard";

export function ExperienceSection() {
  const [activeStage, setActiveStage] = useState<number>(6);
  const currentStage =
    RESUME.qualityPipeline.find((s) => s.step === activeStage) ??
    RESUME.qualityPipeline[5];

  return (
    <section
      id="experience"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20"
    >
      <div className="w-full space-y-10 sm:space-y-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="space-y-2.5"
        >
          <span className="liquid-pill inline-flex items-center rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wider text-[var(--accent-emerald)]">
            Experience &amp; Engineering Standards
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Delivery, Quality &amp; Recognition
          </h2>
          <p className="max-w-3xl text-sm sm:text-base text-[var(--text-secondary)]">
            3.5+ years shipping production web &amp; mobile platforms with strict automated quality gates, release discipline, and team mentorship.
          </p>
        </motion.div>

        {/* Main Experience + Quality Pipeline Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Professional Experience Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex"
          >
            <LiquidCard
              strong
              glowColor="rgba(52, 211, 153, 0.22)"
              className="scroll-reveal-card rounded-3xl p-6 sm:p-8 w-full flex flex-col justify-between"
            >
              <div className="flex flex-col justify-between h-full gap-6">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--hairline-border)]">
                    <div className="flex items-start gap-3.5">
                      <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--pill-emerald-bg)] border border-[var(--pill-emerald-border)] text-[var(--accent-emerald)]">
                        <Briefcase aria-hidden="true" className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                          {RESUME.experience.role}
                        </h3>
                        <a
                          href={RESUME.experience.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent("company_link_clicked", {
                              company: RESUME.experience.company,
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[var(--accent-cyan)] hover:underline"
                        >
                          <span>{RESUME.experience.company}</span>
                          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-[var(--text-secondary)]">
                      <span className="liquid-pill rounded-full px-3 py-1 font-medium text-[var(--text-primary)]">
                        {RESUME.experience.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                        <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                        {RESUME.experience.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {RESUME.experience.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[var(--accent-cyan)] mt-1"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Delivery & Domain Summary Grid filling bottom cleanly */}
                <div className="pt-5 border-t border-[var(--hairline-border)] grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {RESUME.experience.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="liquid-subcard rounded-2xl px-4 py-3 space-y-0.5"
                    >
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                        {item.label}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </LiquidCard>
          </motion.div>

          {/* Right Column: Interactive 6-Stage Quality Gate + Awards + Education */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Interactive 6-Level Quality Pipeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <LiquidCard
                strong
                glowColor="rgba(167, 139, 250, 0.24)"
                className="scroll-reveal-card rounded-3xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Terminal aria-hidden="true" className="h-4 w-4 text-[var(--accent-violet)]" />
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      6-Level Husky Quality Pipeline
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--pill-emerald-bg)] border border-[var(--pill-emerald-border)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--accent-emerald)]">
                    <ShieldCheck aria-hidden="true" className="h-3 w-3" />
                    0 Issues
                  </span>
                </div>

                <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  Pre-commit automated gate built for Singlife Claims (
                  <span className="font-mono text-[var(--accent-cyan)]">&lt;3% duplication</span>
                  ). Select a stage to inspect:
                </p>

                <div
                  role="group"
                  aria-label="Quality pipeline stages"
                  className="mt-4 grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2"
                >
                  {RESUME.qualityPipeline.map((stage) => {
                    const selected = stage.step === activeStage;
                    return (
                      <button
                        key={stage.step}
                        type="button"
                        onClick={() => {
                          setActiveStage(stage.step);
                          trackEvent("quality_stage_selected", {
                            step: stage.step,
                            name: stage.name,
                            tool: stage.tool,
                          });
                        }}
                        aria-pressed={selected}
                        className={`relative rounded-xl px-2.5 py-2 text-left transition-all cursor-pointer border ${
                          selected
                            ? "liquid-tab-active text-[var(--text-primary)]"
                            : "border-[var(--hairline-border)] bg-[var(--surface-chip)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        <div className="text-[10px] font-mono text-[var(--accent-cyan)]">
                          0{stage.step}
                        </div>
                        <div className="text-xs font-semibold truncate">
                          {stage.name}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 liquid-subcard rounded-2xl p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent-violet)]">
                      Stage 0{currentStage.step} · {currentStage.tool}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--accent-emerald)]">
                      Passed
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {currentStage.description}
                  </p>
                </div>
              </LiquidCard>
            </motion.div>

            {/* Awards & Recognition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14 }}
            >
              <LiquidCard
                glowColor="rgba(251, 191, 36, 0.22)"
                className="scroll-reveal-card rounded-3xl p-6"
              >
                <div className="flex items-center gap-2 pb-4">
                  <Trophy aria-hidden="true" className="h-5 w-5 text-[var(--accent-amber)]" />
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Awards &amp; Recognition
                  </h3>
                </div>

                <div className="space-y-3">
                  {RESUME.awards.map((award) => (
                    <div
                      key={award.title}
                      className="liquid-subcard rounded-2xl p-3.5 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)]">
                          <Award aria-hidden="true" className="h-4 w-4 text-[var(--accent-amber)]" />
                          {award.title}
                        </span>
                        <span className="rounded-full bg-[var(--pill-amber-bg)] border border-[var(--pill-amber-border)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--accent-amber)]">
                          {award.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        {award.description}
                      </p>
                    </div>
                  ))}
                </div>
              </LiquidCard>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.18 }}
            >
              <LiquidCard
                glowColor="rgba(56, 189, 248, 0.22)"
                className="scroll-reveal-card rounded-3xl p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--pill-cyan-bg)] border border-[var(--pill-cyan-border)] text-[var(--accent-cyan)]">
                      <GraduationCap aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                        {RESUME.education.degree}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        {RESUME.education.institution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--hairline-border)] text-xs font-mono">
                  <span className="text-[var(--text-muted)]">
                    {RESUME.education.period}
                  </span>
                  <span className="liquid-pill rounded-full px-3 py-1 font-semibold text-[var(--accent-cyan)]">
                    CGPA: {RESUME.education.cgpa}
                  </span>
                </div>
              </LiquidCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
