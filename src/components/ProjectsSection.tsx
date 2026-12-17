"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  Shield,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { RESUME, type ProjectItem } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";
import { LiquidCard } from "./LiquidCard";
import { MagneticWrapper } from "./MagneticWrapper";
import { useMotionPreferences } from "./MotionPreferencesContext";

const PROJECT_THEME: Record<
  ProjectItem["accent"],
  {
    glow: string;
    gradientText: string;
    pill: string;
    icon: typeof TrendingUp;
  }
> = {
  cyan: {
    glow: "rgba(56, 189, 248, 0.28)",
    gradientText: "from-cyan-500 to-sky-500",
    pill: "bg-[var(--pill-cyan-bg)] text-[var(--accent-cyan)] border-[var(--pill-cyan-border)]",
    icon: TrendingUp,
  },
  emerald: {
    glow: "rgba(52, 211, 153, 0.28)",
    gradientText: "from-emerald-500 to-teal-400",
    pill: "bg-[var(--pill-emerald-bg)] text-[var(--accent-emerald)] border-[var(--pill-emerald-border)]",
    icon: Sparkles,
  },
  violet: {
    glow: "rgba(167, 139, 250, 0.28)",
    gradientText: "from-violet-500 to-fuchsia-500",
    pill: "bg-[var(--pill-violet-bg)] text-[var(--accent-violet)] border-[var(--pill-violet-border)]",
    icon: Shield,
  },
};

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { isMotionPaused } = useMotionPreferences();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const savedScrollYRef = useRef<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 28 });
  const leftCardX = useTransform(smoothProgress, [0, 0.28], [-28, 0]);
  const leftCardRotateY = useTransform(smoothProgress, [0, 0.28], [6, 0]);
  const centerCardY = useTransform(smoothProgress, [0, 0.28], [46, 0]);
  const centerCardScale = useTransform(smoothProgress, [0, 0.28], [0.93, 1]);
  const rightCardX = useTransform(smoothProgress, [0, 0.28], [28, 0]);
  const rightCardRotateY = useTransform(smoothProgress, [0, 0.28], [-6, 0]);
  const sideCardY = useTransform(smoothProgress, [0, 0.28], [28, 0]);

  const openProjectModal = (
    project: ProjectItem,
    trigger: HTMLButtonElement | null
  ) => {
    savedScrollYRef.current = window.scrollY;
    lastTriggerRef.current = trigger;
    setSelectedProject(project);
    trackEvent("project_details_viewed", {
      project_id: project.id,
      project_name: project.name,
      domain: project.domain,
    });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!selectedProject || !dialog || dialog.open) return;

    const targetScrollY = savedScrollYRef.current;
    dialog.showModal();
    closeBtnRef.current?.focus({ preventScroll: true });

    if (window.scrollY !== targetScrollY) {
      window.scrollTo({ top: targetScrollY, behavior: "instant" as ScrollBehavior });
    }
  }, [selectedProject]);

  const closeProjectModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  // Fallback light-dismiss for browsers without native dialog closedby="any" (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleDialogClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    const returnScrollY = savedScrollYRef.current;
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus({ preventScroll: true });
      if (window.scrollY !== returnScrollY) {
        window.scrollTo({ top: returnScrollY, behavior: "instant" as ScrollBehavior });
      }
    });
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20"
    >
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2.5 mb-8 sm:mb-12"
        >
          <span className="liquid-pill inline-flex items-center rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wider text-[var(--accent-violet)]">
            Selected Work
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Featured Projects
          </h2>
          <p className="max-w-3xl text-sm sm:text-base text-[var(--text-secondary)]">
            Production web and mobile applications delivered across FinTech, ESG Sustainability, and Insurance—featuring white-label multi-tenancy, reusable component architecture, and RBAC/SSO security.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {RESUME.projects.map((project, index) => {
            const theme = PROJECT_THEME[project.accent];
            const Icon = theme.icon;

            const cardScrollStyle = isMotionPaused
              ? { transformPerspective: 1000 }
              : index === 0
              ? {
                  x: leftCardX,
                  y: sideCardY,
                  rotateY: leftCardRotateY,
                  transformPerspective: 1000,
                }
              : index === 1
              ? {
                  y: centerCardY,
                  scale: centerCardScale,
                  transformPerspective: 1000,
                }
              : {
                  x: rightCardX,
                  y: sideCardY,
                  rotateY: rightCardRotateY,
                  transformPerspective: 1000,
                };

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 32, rotateX: 10, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  type: "spring",
                  stiffness: 190,
                  damping: 22,
                  delay: index * 0.1,
                }}
                style={cardScrollStyle}
                className="flex"
              >
                <LiquidCard
                  strong
                  interactiveTilt
                  shimmerSweep
                  glowColor={theme.glow}
                  className="scroll-reveal-card rounded-3xl p-6 sm:p-7 w-full"
                >
                  <div className="flex flex-col justify-between h-full">
                    <div>
                    {/* Domain & Impact Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          {project.domain}
                        </span>
                        <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                          {project.name}
                        </h3>
                        <p className="text-sm font-medium text-[var(--text-secondary)]">
                          {project.subtitle}
                        </p>
                      </div>

                      <div
                        className={`inline-flex flex-col items-end rounded-2xl border px-3 py-1.5 text-right ${theme.pill}`}
                      >
                        <span className="font-display text-base font-extrabold leading-tight">
                          {project.impactMetric}
                        </span>
                        <span className="text-[10px] font-mono opacity-90">
                          {project.impactLabel}
                        </span>
                      </div>
                    </div>

                    {/* Platform pill */}
                    <div className="mt-4 inline-flex items-center gap-1.5 liquid-pill rounded-full px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
                      <Icon aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                      <span>{project.platform}</span>
                    </div>

                    {/* Summary */}
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    {/* Top 2 Architecture Highlights */}
                    <ul className="mt-4 space-y-2 border-t border-[var(--hairline-border)] pt-4">
                      {project.highlights.slice(0, 2).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-[var(--accent-emerald)] mt-0.5"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack + CTA */}
                  <div className="mt-6 pt-4 border-t border-[var(--hairline-border)] space-y-4">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 6).map((item) => (
                        <li
                          key={item}
                          className="liquid-pill rounded-full px-2.5 py-0.5 text-[11px] font-mono text-[var(--text-primary)]"
                        >
                          {item}
                        </li>
                      ))}
                      {project.tech.length > 6 && (
                        <li className="liquid-pill rounded-full px-2.5 py-0.5 text-[11px] font-mono text-[var(--accent-cyan)]">
                          +{project.tech.length - 6} more
                        </li>
                      )}
                    </ul>

                    <MagneticWrapper strength={0.14} className="w-full block">
                      <button
                        type="button"
                        onClick={(e) => openProjectModal(project, e.currentTarget)}
                        className="touch-target group w-full liquid-subcard hover:bg-[var(--surface-chip)] inline-flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all cursor-pointer"
                      >
                        <span>View Full Details</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 text-[var(--accent-cyan)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </button>
                    </MagneticWrapper>
                  </div>
                  </div>
                </LiquidCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Native <dialog> Modal for Project Details */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={handleDialogClose}
        {...({ closedby: "any" } as Record<string, string>)}
        className="liquid-dialog liquid-modal w-full"
      >
        {selectedProject && (
          <div className="flex flex-col max-h-[88dvh]">
            {/* Sticky Modal Header */}
            <div className="flex items-start justify-between gap-4 p-5 sm:p-7 border-b border-[var(--hairline-border)]">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="liquid-pill rounded-full px-3 py-0.5 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
                    {selectedProject.domain}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    {selectedProject.platform}
                  </span>
                </div>
                <h1
                  id="project-dialog-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] pt-1"
                >
                  {selectedProject.name} — {selectedProject.subtitle}
                </h1>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeProjectModal}
                aria-label="Close project details"
                className="touch-target liquid-pill inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto overscroll-contain p-5 sm:p-7 space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {selectedProject.summary}
              </p>

              {/* Architecture Snapshot Grid */}
              <div>
                <h2 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-cyan)] mb-3">
                  <Cpu aria-hidden="true" className="h-4 w-4" />
                  Architecture Snapshot
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.architectureNotes.map((note, noteIdx) => (
                    <motion.div
                      key={note.label}
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.3, delay: noteIdx * 0.05 }}
                      className="liquid-subcard rounded-2xl p-3.5 space-y-0.5"
                    >
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                        {note.label}
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {note.value}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Engineering Contributions */}
              <div>
                <h2 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-violet)] mb-3">
                  <Layers aria-hidden="true" className="h-4 w-4" />
                  Key Engineering Contributions
                </h2>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item, hlIdx) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.1 + hlIdx * 0.04 }}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[var(--accent-emerald)] mt-1"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Complete Tech Stack */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                  Technology Stack
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <li
                      key={t}
                      className="liquid-pill rounded-full px-3 py-1 text-xs font-mono font-medium text-[var(--text-primary)]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <form
              method="dialog"
              className="flex items-center justify-end gap-3 p-4 sm:px-7 border-t border-[var(--hairline-border)]"
            >
              <button
                type="submit"
                className="touch-target rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2 text-sm font-semibold text-white cursor-pointer transition-transform hover:scale-[1.02]"
              >
                Done
              </button>
            </form>
          </div>
        )}
      </dialog>
    </section>
  );
}
