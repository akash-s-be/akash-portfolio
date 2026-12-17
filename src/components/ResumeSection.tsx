"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  Download,
  ExternalLink,
  Eye,
  FileSpreadsheet,
  FileText,
  Sparkles,
} from "lucide-react";
import { RESUME } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";
import { LiquidCard } from "./LiquidCard";
import { MagneticWrapper } from "./MagneticWrapper";
import { useMotionPreferences } from "./MotionPreferencesContext";
import { ResumeModal } from "./ResumeModal";

export function ResumeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const { isMotionPaused } = useMotionPreferences();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 28 });
  const frameScale = useTransform(smoothProgress, [0, 1], [0.95, 1]);
  const frameY = useTransform(smoothProgress, [0, 1], [30, 0]);

  const handleOpenPreview = () => {
    setPreviewOpen(true);
    trackEvent("resume_viewed", { format: "pdf", source: "resume_section" });
  };

  return (
    <section
      ref={sectionRef}
      id="resume"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20"
    >
      <div className="w-full space-y-8 sm:space-y-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45 }}
          className="space-y-2.5"
        >
          <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            Curriculum Vitae
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            View &amp; Download Resume
          </h2>
          <p className="max-w-3xl text-sm sm:text-base text-[var(--text-secondary)]">
            Preview my resume directly in your browser or download a copy in PDF or editable Word (.docx) format.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          style={isMotionPaused ? undefined : { scale: frameScale, y: frameY }}
        >
          <LiquidCard
            strong
            shimmerSweep
            glowColor="rgba(56, 189, 248, 0.24)"
            className="scroll-reveal-card rounded-[2rem] p-5 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Column: Interactive Preview Launcher */}
              <div className="lg:col-span-6 liquid-subcard rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
                      <FileText aria-hidden="true" className="h-4 w-4" />
                      Resume Dossier
                    </span>
                    <span className="liquid-pill rounded-full px-3 py-0.5 text-[11px] font-mono text-[var(--accent-emerald)]">
                      PDF · DOCX Ready
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                      {RESUME.profile.name} — {RESUME.profile.role}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {RESUME.profile.experienceYears} years building production web &amp; mobile platforms with React.js, Next.js (SSR), React Native, and TypeScript across FinTech, ESG, and Insurance.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {["3.5+ Years Exp", "React / Next.js", "React Native", "TypeScript", "FinTech · ESG · Insurance"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="liquid-pill rounded-full px-3 py-1 text-xs font-mono text-[var(--text-primary)]"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <MagneticWrapper strength={0.18}>
                    <button
                      type="button"
                      onClick={handleOpenPreview}
                      className="touch-target inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(14,165,233,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                    >
                      <Eye aria-hidden="true" className="h-4 w-4" />
                      <span>View Resume</span>
                    </button>
                  </MagneticWrapper>

                  <MagneticWrapper strength={0.15}>
                    <a
                      href={RESUME.resumeFiles.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("resume_viewed", {
                          format: "pdf",
                          source: "resume_section_new_tab",
                        })
                      }
                      className="touch-target liquid-pill inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-transform hover:scale-[1.02]"
                    >
                      <span>Open in New Tab</span>
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                    </a>
                  </MagneticWrapper>
                </div>
              </div>

              {/* Right Column: Both Document Formats (PDF & DOCX) */}
              <div className="lg:col-span-6 flex flex-col gap-4">
                {/* PDF Document Card */}
                <div className="liquid-subcard flex-1 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--pill-cyan-bg)] border border-[var(--pill-cyan-border)] text-[var(--accent-cyan)]">
                      <FileText aria-hidden="true" className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-base font-bold text-[var(--text-primary)]">
                          PDF Document
                        </span>
                        <span className="rounded-full bg-[var(--pill-cyan-bg)] border border-[var(--pill-cyan-border)] px-2 py-0.5 text-[10px] font-mono text-[var(--accent-cyan)]">
                          .pdf · {RESUME.resumeFiles.pdfSize}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-secondary)] truncate">
                        {RESUME.resumeFiles.pdfFilename}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Formatted for instant browser viewing, printing &amp; sharing.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleOpenPreview}
                      className="touch-target liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer transition-transform hover:scale-[1.03]"
                    >
                      <Eye aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                      <span>Preview</span>
                    </button>

                    <a
                      href={RESUME.resumeFiles.pdfUrl}
                      download={RESUME.resumeFiles.pdfFilename}
                      onClick={() =>
                        trackEvent("resume_downloaded", {
                          format: "pdf",
                          source: "resume_section",
                        })
                      }
                      className="touch-target inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(14,165,233,0.45)] transition-transform hover:scale-[1.03]"
                    >
                      <Download aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>

                {/* Word (.docx) Document Card */}
                <div className="liquid-subcard flex-1 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--pill-violet-bg)] border border-[var(--pill-violet-border)] text-[var(--accent-violet)]">
                      <FileSpreadsheet aria-hidden="true" className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-base font-bold text-[var(--text-primary)]">
                          Word Document
                        </span>
                        <span className="rounded-full bg-[var(--pill-violet-bg)] border border-[var(--pill-violet-border)] px-2 py-0.5 text-[10px] font-mono text-[var(--accent-violet)]">
                          .docx · {RESUME.resumeFiles.docxSize}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-secondary)] truncate">
                        {RESUME.resumeFiles.docxFilename}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        Editable ATS-friendly document for recruiters &amp; hiring teams.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={RESUME.resumeFiles.docxUrl}
                      download={RESUME.resumeFiles.docxFilename}
                      onClick={() =>
                        trackEvent("resume_downloaded", {
                          format: "docx",
                          source: "resume_section",
                        })
                      }
                      className="touch-target liquid-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-transform hover:scale-[1.03]"
                    >
                      <Download aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-violet)]" />
                      <span>Download DOCX</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </LiquidCard>
        </motion.div>
      </div>

      <ResumeModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        source="resume_section"
      />
    </section>
  );
}
