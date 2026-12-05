"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Mail, Send, X } from "lucide-react";
import { RESUME } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";

interface MailBoxButtonProps {
  className?: string;
  children: React.ReactNode;
}

export function MailBoxButton({ className = "", children }: MailBoxButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const savedScrollYRef = useRef(0);

  const mailtoUrl = `mailto:${RESUME.profile.email}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    RESUME.profile.email
  )}`;

  const handleOpen = () => {
    savedScrollYRef.current = window.scrollY;
    setOpen(true);
    trackEvent("mailbox_opened");
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog || dialog.open) return;

    const targetY = savedScrollYRef.current;
    dialog.showModal();
    closeBtnRef.current?.focus({ preventScroll: true });
    if (window.scrollY !== targetY) {
      window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let downOutside = false;
    const onDown = (e: PointerEvent) => {
      downOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (downOutside && isOutside(e)) dialog.close();
      downOutside = false;
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    const returnY = savedScrollYRef.current;
    setOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true });
      if (window.scrollY !== returnY) {
        window.scrollTo({ top: returnY, behavior: "instant" as ScrollBehavior });
      }
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(RESUME.profile.email);
      setCopied(true);
      trackEvent("mailbox_action_clicked", { action: "copy_email" });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpen}
        className={className}
      >
        {children}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="mailbox-dialog-title"
        onClose={handleClose}
        {...({ closedby: "any" } as Record<string, string>)}
        className="liquid-dialog liquid-glass-strong w-full max-w-md"
      >
        {open && (
          <div className="p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--pill-cyan-bg)] border border-[var(--pill-cyan-border)] text-[var(--accent-cyan)]">
                  <Mail aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h1
                    id="mailbox-dialog-title"
                    className="font-display text-lg font-bold text-[var(--text-primary)]"
                  >
                    Open Mail Box
                  </h1>
                  <p className="text-xs font-mono text-[var(--accent-cyan)]">
                    {RESUME.profile.email}
                  </p>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close mail box"
                className="touch-target liquid-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Choose how you would like to send an email to{" "}
              <span className="font-semibold text-[var(--text-primary)]">
                {RESUME.profile.name}
              </span>
              :
            </p>

            <div className="flex flex-col gap-2.5">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent("mailbox_action_clicked", { action: "gmail_web" });
                  dialogRef.current?.close();
                }}
                className="touch-target inline-flex items-center justify-between rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.01]"
              >
                <span>Compose in Gmail Web</span>
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>

              <a
                href={mailtoUrl}
                onClick={() => {
                  trackEvent("mailbox_action_clicked", { action: "mailto" });
                  dialogRef.current?.close();
                }}
                className="touch-target liquid-subcard inline-flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-transform hover:scale-[1.01]"
              >
                <span>Open Default Mail App</span>
                <Mail aria-hidden="true" className="h-4 w-4 text-[var(--accent-cyan)]" />
              </a>

              <a
                href="#contact"
                onClick={() => {
                  trackEvent("mailbox_action_clicked", { action: "portfolio_form" });
                  dialogRef.current?.close();
                }}
                className="touch-target liquid-subcard inline-flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-transform hover:scale-[1.01]"
              >
                <span>Write Message in Portfolio Form</span>
                <Send aria-hidden="true" className="h-4 w-4 text-[var(--accent-violet)]" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="touch-target liquid-subcard inline-flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--text-primary)] cursor-pointer transition-transform hover:scale-[1.01]"
              >
                <span>{copied ? "Email Copied!" : "Copy Email Address"}</span>
                {copied ? (
                  <Check aria-hidden="true" className="h-4 w-4 text-[var(--accent-emerald)]" />
                ) : (
                  <Copy aria-hidden="true" className="h-4 w-4 text-[var(--accent-cyan)]" />
                )}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
