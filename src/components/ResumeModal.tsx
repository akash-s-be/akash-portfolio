"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, FileText, Maximize2, Minimize2, X } from "lucide-react";
import { RESUME } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  source?: string;
}

export function ResumeModal({ open, onClose, source = "resume_section" }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const savedScrollYRef = useRef<number>(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      savedScrollYRef.current = window.scrollY;
      dialog.showModal();
      closeBtnRef.current?.focus({ preventScroll: true });

      if (window.scrollY !== savedScrollYRef.current) {
        window.scrollTo({
          top: savedScrollYRef.current,
          behavior: "instant" as ScrollBehavior,
        });
      }
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for browsers without native dialog closedby="any"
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
    setIsFullscreen(false);
    onClose();
    requestAnimationFrame(() => {
      if (window.scrollY !== returnScrollY) {
        window.scrollTo({
          top: returnScrollY,
          behavior: "instant" as ScrollBehavior,
        });
      }
    });
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-dialog-title"
      onClose={handleDialogClose}
      onCancel={(event) => {
        if (isFullscreen) {
          event.preventDefault();
          setIsFullscreen(false);
        }
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className={`liquid-dialog liquid-modal resume-preview-dialog w-full ${
        isFullscreen ? "resume-preview-fullscreen" : ""
      }`}
    >
      {open && (
        <div className={`flex flex-col ${isFullscreen ? "h-full" : "max-h-[86dvh]"}`}>
          {/* Sticky Header */}
          <div className="flex items-start justify-between gap-4 p-4 sm:p-6 border-b border-[var(--hairline-border)]">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
                  <FileText aria-hidden="true" className="h-3 w-3" />
                  PDF Preview
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {RESUME.resumeFiles.pdfFilename}
                </span>
              </div>
              <h2
                id="resume-dialog-title"
                className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)] pt-0.5"
              >
                {RESUME.profile.name} — {RESUME.profile.role} Resume
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setIsFullscreen((current) => !current)}
                aria-label={isFullscreen ? "Exit fullscreen resume preview" : "View resume preview fullscreen"}
                aria-pressed={isFullscreen}
                className="touch-target liquid-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 aria-hidden="true" className="h-4.5 w-4.5" />
                ) : (
                  <Maximize2 aria-hidden="true" className="h-4.5 w-4.5" />
                )}
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close resume preview"
                className="touch-target liquid-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 pb-6 sm:p-6 sm:pb-8 space-y-3">
            <div className="rounded-2xl overflow-hidden border border-[var(--hairline-border)] bg-white/95 shadow-inner">
              <iframe
                src={`${RESUME.resumeFiles.pdfUrl}#view=FitH`}
                title={`${RESUME.profile.name} Resume PDF Preview`}
                className={`w-full border-0 ${
                  isFullscreen ? "h-[calc(90dvh-13rem)] min-h-[28rem]" : "h-[52vh] sm:h-[60vh]"
                }`}
              />
            </div>
            <p className="text-xs text-[var(--text-muted)] text-center">
              If your browser does not display inline PDFs,{" "}
              <a
                href={RESUME.resumeFiles.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("resume_viewed", { format: "pdf", source: `${source}_fallback` })
                }
                className="text-[var(--accent-cyan)] font-medium hover:underline"
              >
                open the PDF in a new tab
              </a>{" "}
              or download either format below.
            </p>
          </div>

          {/* Footer Actions */}
          <div className="resume-modal-footer flex flex-wrap items-center justify-between gap-2.5 px-4 pt-4 sm:px-6 sm:pt-4 border-t border-[var(--hairline-border)]">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={RESUME.resumeFiles.pdfUrl}
                download={RESUME.resumeFiles.pdfFilename}
                onClick={() =>
                  trackEvent("resume_downloaded", { format: "pdf", source: `${source}_modal` })
                }
                className="touch-target inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(14,165,233,0.5)] transition-transform hover:scale-[1.02]"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                <span>Download PDF</span>
              </a>

              <a
                href={RESUME.resumeFiles.docxUrl}
                download={RESUME.resumeFiles.docxFilename}
                onClick={() =>
                  trackEvent("resume_downloaded", { format: "docx", source: `${source}_modal` })
                }
                className="touch-target liquid-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition-transform hover:scale-[1.02]"
              >
                <Download aria-hidden="true" className="h-4 w-4 text-[var(--accent-violet)]" />
                <span>Download DOCX</span>
              </a>

              <a
                href={RESUME.resumeFiles.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("resume_viewed", { format: "pdf", source: `${source}_new_tab` })
                }
                className="touch-target liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <span>New Tab</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="touch-target liquid-pill rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer transition-transform hover:scale-[1.02]"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
