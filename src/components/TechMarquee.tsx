"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import {
  Bot,
  Code2,
  Database,
  Pause,
  Play,
  ShieldCheck,
  Smartphone,
  Waves,
} from "lucide-react";
import { RESUME, type MarqueeTechItem } from "@/data/resume";
import { trackEvent } from "@/lib/analytics";
import { useMotionPreferences } from "./MotionPreferencesContext";

const CATEGORY_META: Record<
  MarqueeTechItem["category"],
  {
    icon: typeof Code2;
    iconBox: string;
    tagColor: string;
  }
> = {
  frontend: {
    icon: Code2,
    iconBox:
      "bg-[var(--pill-cyan-bg)] border-[var(--pill-cyan-border)] text-[var(--accent-cyan)]",
    tagColor: "text-[var(--accent-cyan)]",
  },
  state: {
    icon: Database,
    iconBox:
      "bg-[var(--pill-violet-bg)] border-[var(--pill-violet-border)] text-[var(--accent-violet)]",
    tagColor: "text-[var(--accent-violet)]",
  },
  mobile: {
    icon: Smartphone,
    iconBox:
      "bg-[var(--pill-emerald-bg)] border-[var(--pill-emerald-border)] text-[var(--accent-emerald)]",
    tagColor: "text-[var(--accent-emerald)]",
  },
  quality: {
    icon: ShieldCheck,
    iconBox:
      "bg-[var(--pill-amber-bg)] border-[var(--pill-amber-border)] text-[var(--accent-amber)]",
    tagColor: "text-[var(--accent-amber)]",
  },
  workflow: {
    icon: Bot,
    iconBox:
      "bg-[var(--pill-cyan-bg)] border-[var(--pill-cyan-border)] text-[var(--accent-aqua)]",
    tagColor: "text-[var(--accent-aqua)]",
  },
};

type StreamSpeed = "calm" | "flow" | "brisk";

const SPEED_DURATIONS: Record<StreamSpeed, [string, string, string]> = {
  calm: ["64s", "70s", "76s"],
  flow: ["42s", "46s", "52s"],
  brisk: ["26s", "28s", "32s"],
};

function MarqueeTrack({
  items,
  direction = "left",
  duration,
}: {
  items: readonly MarqueeTechItem[];
  direction?: "left" | "right";
  duration: string;
}) {
  const repeated = [...items, ...items];

  return (
    <div className="marquee-wrapper relative overflow-hidden py-1.5">
      <div
        style={{ animationDuration: duration }}
        className={`flex w-max gap-3.5 ${
          direction === "right" ? "marquee-track-reverse" : "marquee-track"
        }`}
      >
        {repeated.map((item, idx) => {
          const meta = CATEGORY_META[item.category];
          const Icon = meta.icon;

          return (
            <a
              key={`${item.name}-${idx}`}
              href="#skills"
              onClick={() =>
                trackEvent("tech_stream_item_clicked", {
                  name: item.name,
                  category: item.category,
                })
              }
              className="liquid-glass liquid-sheen group inline-flex items-center gap-3 rounded-2xl px-4 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_14px_34px_-10px_rgba(34,211,238,0.38)] whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${meta.iconBox}`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex flex-col text-left leading-tight">
                <span className="font-display text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                  {item.name}
                </span>
                <span className={`font-mono text-[10px] sm:text-[11px] ${meta.tagColor}`}>
                  {item.tag}
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function TechMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const [speed, setSpeed] = useState<StreamSpeed>("flow");
  const { isMotionPaused, toggleMotionPaused } = useMotionPreferences();
  const durations = SPEED_DURATIONS[speed];

  const { scrollY, scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [-6, 0, 6]);
  const streamXShift = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const streamScale = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.96, 1, 1, 0.97]);

  return (
    <section
      ref={sectionRef}
      aria-label="Technical ecosystem stream"
      className="relative w-full py-8 sm:py-10 my-2 border-y border-[var(--hairline-border)] bg-[var(--glass-bg-subtle)] backdrop-blur-2xl overflow-hidden"
    >
      {/* Subtle animated water wave shimmer behind stream */}
      <div
        aria-hidden="true"
        className="water-wave-band pointer-events-none absolute -inset-x-10 top-0 h-full opacity-45"
        style={{
          background:
            "radial-gradient(60% 90% at 25% 50%, rgba(34, 211, 238, 0.12), transparent 65%), radial-gradient(55% 90% at 78% 50%, rgba(99, 102, 241, 0.11), transparent 65%)",
        }}
      />

      {/* Full-width Stream Controls Header */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--pill-cyan-bg)] border border-[var(--pill-cyan-border)] text-[var(--accent-cyan)]">
            <Waves aria-hidden="true" className="h-4 w-4" />
            <span
              aria-hidden="true"
              className="pulse-ring-beacon absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400"
            />
          </span>
          <div>
            <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Technical Ecosystem Stream
            </p>
            <p className="text-[11px] text-[var(--text-muted)]">
              Hover any stream to inspect · Click any capsule to explore skills
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Speed selector */}
          <div
            role="group"
            aria-label="Stream flow speed"
            className="liquid-pill inline-flex items-center gap-1 rounded-full p-1"
          >
            {(["calm", "flow", "brisk"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setSpeed(option);
                  trackEvent("tech_stream_speed_changed", { speed: option });
                }}
                aria-pressed={speed === option}
                className={`rounded-full px-3 py-1 text-[11px] font-mono capitalize transition-all cursor-pointer ${
                  speed === option
                    ? "liquid-tab-active font-semibold text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {/* Dedicated pause/play control right next to the stream */}
          <button
            type="button"
            onClick={toggleMotionPaused}
            aria-label={isMotionPaused ? "Play technology stream" : "Pause technology stream"}
            className="touch-target liquid-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            {isMotionPaused ? (
              <>
                <Play aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3 Full-Bleed Counter-Scrolling Liquid Glass Tracks */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 space-y-2.5"
        style={{
          ...(isMotionPaused ? {} : { skewX, x: streamXShift, scale: streamScale }),
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
        }}
      >
        <MarqueeTrack items={RESUME.marqueeTracks.rowOne} direction="left" duration={durations[0]} />
        <MarqueeTrack items={RESUME.marqueeTracks.rowTwo} direction="right" duration={durations[1]} />
        <MarqueeTrack items={RESUME.marqueeTracks.rowThree} direction="left" duration={durations[2]} />
      </motion.div>
    </section>
  );
}
