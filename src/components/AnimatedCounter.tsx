"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPreferences } from "./MotionPreferencesContext";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  durationMs = 1100,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const hasDecimal = !Number.isInteger(value);
  const [displayValue, setDisplayValue] = useState<number>(value);
  const { isMotionPaused } = useMotionPreferences();

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimatedRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || isMotionPaused || value === 0) {
      hasAnimatedRef.current = true;
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;

        hasAnimatedRef.current = true;
        observer.disconnect();

        const startTime = performance.now();

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / durationMs, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = value * eased;
          setDisplayValue(hasDecimal ? Number(current.toFixed(1)) : Math.round(current));

          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplayValue(value);
          }
        };

        setDisplayValue(0);
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, durationMs, hasDecimal, isMotionPaused]);

  const shownValue = isMotionPaused ? value : displayValue;

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {hasDecimal ? shownValue.toFixed(1) : shownValue}
      {suffix}
    </span>
  );
}
