"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { RESUME } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";
import { LiquidCard } from "./LiquidCard";
import { MailBoxButton } from "./MailBoxButton";
import { useMotionPreferences } from "./MotionPreferencesContext";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { isMotionPaused } = useMotionPreferences();
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "message" | null>(
    null
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 28 });
  const frameScale = useTransform(smoothProgress, [0, 1], [0.95, 1]);
  const frameY = useTransform(smoothProgress, [0, 1], [34, 0]);
  const leftX = useTransform(smoothProgress, [0, 1], [-24, 0]);
  const rightX = useTransform(smoothProgress, [0, 1], [24, 0]);
  const [statusMessage, setStatusMessage] = useState("");
  const [sendError, setSendError] = useState("");
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isReadyToSend, setIsReadyToSend] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (!isReadyToSend) return;
    const timer = window.setTimeout(() => {
      setIsReadyToSend(false);
      setSendError("");
      setName("");
      setSenderEmail("");
      setMessage("");
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [isReadyToSend]);

  const trimmedName = name.trim() || "Hiring Team";
  const trimmedEmail = senderEmail.trim();
  const trimmedMessage = message.trim();

  const handleCopy = async (
    field: "email" | "phone" | "message",
    value: string,
    label: string
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setStatusMessage(`${label} copied to clipboard.`);
      trackEvent("contact_copied", { field });
      window.setTimeout(() => setCopiedField(null), 2400);
    } catch {
      setStatusMessage(`Unable to copy ${label.toLowerCase()} automatically.`);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;
    setSendError("");

    if (trimmedName.length < 2) {
      setSendError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSendError("Please enter a valid email address (e.g., name@company.com).");
      return;
    }
    if (trimmedMessage.length < 10) {
      setSendError("Please enter a message of at least 10 characters.");
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmedName, email: trimmedEmail, message: trimmedMessage, website: "" }),
      });
      const result = (await response.json()) as { error?: string; emailId?: string };
      if (!response.ok) throw new Error(result.error || "Unable to send your message. Please try again.");
      setIsReadyToSend(true);
      trackEvent("contact_message_sent", { message_length: trimmedMessage.length });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unable to send your message. Please try again.";
      setSendError(errorMessage);
      trackEvent("contact_message_failed");
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setIsReadyToSend(false);
    setCopiedField(null);
    setSendError("");
    setName("");
    setSenderEmail("");
    setMessage("");
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20"
    >
      <div className="w-full space-y-8 sm:space-y-10">
        {/* Aligned Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45 }}
          className="space-y-2.5"
        >
          <span className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wider text-[var(--accent-cyan)]">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            Let&apos;s Collaborate
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Ready to Build Something Remarkable?
          </h2>
          <p className="max-w-3xl text-sm sm:text-base text-[var(--text-secondary)]">
            Open to impactful Frontend, Next.js, React Native, and UI Architecture opportunities. Reach out directly or compose a message below.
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
            glowColor="rgba(56, 189, 248, 0.25)"
            className="scroll-reveal-card rounded-[2rem] p-5 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Column: Distinct Individual Sub-Cards */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={isMotionPaused ? undefined : { x: leftX }}
                className="lg:col-span-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  {/* Direct Email Sub-Card */}
                  <div className="liquid-subcard rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--pill-cyan-bg)] border border-[var(--pill-cyan-border)] text-[var(--accent-cyan)]">
                        <Mail aria-hidden="true" className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          Direct Email
                        </div>
                        <MailBoxButton className="block truncate text-left text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-cyan)] hover:underline transition-colors cursor-pointer">
                          {RESUME.profile.email}
                        </MailBoxButton>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy("email", RESUME.profile.email, "Email address")
                      }
                      aria-label="Copy email address"
                      className="touch-target liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer transition-transform hover:scale-[1.03]"
                    >
                      {copiedField === "email" ? (
                        <>
                          <Check
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-[var(--accent-emerald)]"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-[var(--accent-cyan)]"
                          />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Mobile Number Sub-Card */}
                  <div className="liquid-subcard rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--pill-emerald-bg)] border border-[var(--pill-emerald-border)] text-[var(--accent-emerald)]">
                        <Phone aria-hidden="true" className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          Mobile / Phone
                        </div>
                        <a
                          href={RESUME.profile.phoneHref}
                          onClick={() => trackEvent("phone_clicked", { location: "contact" })}
                          className="block truncate text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-emerald)] hover:underline transition-colors"
                        >
                          {RESUME.profile.phone}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy("phone", RESUME.profile.phone, "Mobile number")
                      }
                      aria-label="Copy mobile number"
                      className="touch-target liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer transition-transform hover:scale-[1.03]"
                    >
                      {copiedField === "phone" ? (
                        <>
                          <Check
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-[var(--accent-emerald)]"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-[var(--accent-emerald)]"
                          />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* LinkedIn Sub-Card */}
                  <a
                    href={RESUME.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("linkedin_clicked", { location: "contact" })}
                    className="liquid-subcard rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--pill-violet-bg)] border border-[var(--pill-violet-border)] text-[var(--accent-violet)] font-display font-bold text-sm">
                        in
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          LinkedIn Profile
                        </div>
                        <div className="truncate text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                          {RESUME.profile.linkedinDisplay}
                        </div>
                      </div>
                    </div>
                    <ExternalLink
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--text-secondary)]"
                    />
                  </a>
                </div>

                {/* Availability summary sub-card */}
                <div className="liquid-subcard rounded-2xl p-4 sm:p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-emerald)]">
                    <span
                      aria-hidden="true"
                      className="pulse-ring-beacon h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"
                    />
                    Available for Opportunities
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    Specializing in React.js, Next.js (SSR), React Native, TypeScript, white-label multi-tenant architectures, and AI-integrated frontend systems.
                  </p>
                  {statusMessage && (
                    <p
                      aria-live="polite"
                      className="pt-1 text-xs font-medium text-[var(--accent-emerald)]"
                    >
                      {statusMessage}
                    </p>
                  )}
                </div>
              </motion.div>

              {/* Right Column: Equal-Height Interactive Message Composer */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={isMotionPaused ? undefined : { x: rightX }}
                className="lg:col-span-7 flex flex-col"
              >
                <AnimatePresence mode="wait">
                  {!isReadyToSend ? (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      onSubmit={handleSubmit}
                      className="liquid-subcard rounded-3xl p-5 sm:p-7 flex-1 flex flex-col justify-between gap-4"
                    >
                      <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
                        <label htmlFor="contact-website">Website</label>
                        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-[var(--text-primary)]"
                          >
                            Your Name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Morgan"
                            className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-cyan-400/60"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-[var(--text-primary)]"
                          >
                            Your Email
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            value={senderEmail}
                            onChange={(e) => setSenderEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="w-full rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-cyan-400/60"
                          />
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col space-y-1.5">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold text-[var(--text-primary)]"
                        >
                          Opportunity or Message Details
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={6}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share details about the frontend role, product requirements, or collaboration timeline..."
                          className="w-full flex-1 resize-y rounded-xl border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-cyan-400/60"
                        />
                      </div>

                      {sendError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-red-400"
                        >
                          <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
                          <span>{sendError}</span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="text-xs text-[var(--text-muted)]">
                          Your message will be delivered directly to{" "}
                          <span className="font-mono text-[var(--text-secondary)]">{RESUME.profile.email}</span>
                        </span>
                        <button
                          type="submit"
                          disabled={isSending}
                          aria-busy={isSending}
                          className="touch-target inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-6px_rgba(14,165,233,0.5)] transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:pointer-events-none disabled:opacity-70"
                        >
                          {isSending ? (
                            <>
                              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                              <span>Sending...</span>
                            </>
                          ) : (
                            <>
                              <Send aria-hidden="true" className="h-4 w-4" />
                              <span>Send Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="contact-ready"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25 }}
                      className="liquid-subcard rounded-3xl p-6 sm:p-10 flex-1 flex flex-col items-center justify-center text-center gap-4"
                    >
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--pill-emerald-bg)] border border-[var(--pill-emerald-border)] text-[var(--accent-emerald)] shadow-[0_0_24px_rgba(52,211,153,0.25)]">
                        <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
                      </span>
                      <div className="space-y-1.5 max-w-md">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                          Message Sent Successfully!
                        </h3>
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                          Thank you for reaching out. Your message has been sent to{" "}
                          <span className="font-mono text-[var(--text-primary)]">{RESUME.profile.email}</span>
                          {trimmedEmail ? ` and I'll reply to ${trimmedEmail} soon.` : "."}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="touch-target mt-1 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
                      >
                        <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Send Another Message</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </LiquidCard>
        </motion.div>
      </div>
    </section>
  );
}
