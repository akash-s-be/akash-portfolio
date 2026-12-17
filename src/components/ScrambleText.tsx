"use client";

import { useEffect, useState } from "react";
import { useMotionPreferences } from "./MotionPreferencesContext";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>";

interface ScrambleTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

export function ScrambleText({
  text,
  className = "",
  durationMs = 650,
}: ScrambleTextProps) {
  const [rendered, setRendered] = useState(text);
  const { isMotionPaused } = useMotionPreferences();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || isMotionPaused) {
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const chars = text.split("");

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const revealedCount = Math.floor(progress * chars.length);

      const next = chars
        .map((ch, idx) => {
          if (ch === " " || ch === "·" || ch === "&") return ch;
          if (idx < revealedCount) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setRendered(next);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setRendered(text);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [text, durationMs, isMotionPaused]);

  const display = isMotionPaused ? text : rendered;

  return <span className={className}>{display}</span>;
}
