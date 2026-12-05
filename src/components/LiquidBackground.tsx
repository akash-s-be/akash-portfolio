"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useMotionPreferences } from "./MotionPreferencesContext";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface Droplet {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  hue: string;
  alpha: number;
}

export function LiquidBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isMotionPaused, effectiveTheme } = useMotionPreferences();

  // Interactive aquatic water caustics & pointer ripple canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const ripples: Ripple[] = [];
    const droplets: Droplet[] = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 97) % 100) * 0.01 * width,
      y: ((i * 53) % 100) * 0.01 * height,
      r: 2 + (i % 4) * 1.4,
      vy: 0.18 + (i % 5) * 0.08,
      vx: ((i % 3) - 1) * 0.12,
      hue: i % 2 === 0 ? "56, 189, 248" : "34, 211, 238",
      alpha: 0.14 + (i % 4) * 0.06,
    }));

    let lastRippleTime = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (isMotionPaused || reducedMotion) return;
      const now = performance.now();
      if (now - lastRippleTime < 140) return;
      lastRippleTime = now;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        maxRadius: 110,
        alpha: effectiveTheme === "dark" ? 0.24 : 0.16,
      });
      if (ripples.length > 8) ripples.shift();
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let rafId = 0;
    let time = 0;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = effectiveTheme === "dark";

      // Soft undulating liquid water caustic ribbons
      const waveCount = 3;
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        const baseY = height * (0.22 + w * 0.28);
        const amp = 26 + w * 12;
        const freq = 0.0028 + w * 0.0009;
        const phase = time * (0.012 + w * 0.004) + w * 1.8;

        ctx.moveTo(0, baseY);
        for (let x = 0; x <= width; x += 28) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 0.6 - phase * 0.7) * (amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - amp, 0, baseY + 260);
        if (dark) {
          grad.addColorStop(
            0,
            w === 0
              ? "rgba(34, 211, 238, 0.055)"
              : w === 1
                ? "rgba(56, 189, 248, 0.048)"
                : "rgba(99, 102, 241, 0.045)"
          );
          grad.addColorStop(1, "rgba(2, 6, 18, 0)");
        } else {
          grad.addColorStop(0, "rgba(14, 165, 233, 0.06)");
          grad.addColorStop(1, "rgba(233, 242, 255, 0)");
        }
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Luminous floating aquatic micro-droplets
      for (const d of droplets) {
        if (!isMotionPaused && !reducedMotion) {
          d.y -= d.vy;
          d.x += d.vx + Math.sin(time * 0.015 + d.r) * 0.12;
          if (d.y < -12) {
            d.y = height + 12;
            d.x = Math.random() * width;
          }
          if (d.x < -12) d.x = width + 12;
          if (d.x > width + 12) d.x = -12;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.hue}, ${dark ? d.alpha : d.alpha * 0.65})`;
        ctx.fill();
      }

      // Pointer-triggered water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(125, 211, 252, ${r.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        r.radius += 1.9;
        r.alpha *= 0.965;
        if (r.radius >= r.maxRadius || r.alpha < 0.01) {
          ripples.splice(i, 1);
        }
      }

      if (!isMotionPaused && !reducedMotion) {
        time += 1;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMotionPaused, effectiveTheme]);

  return (
    <>
      {/* Scroll-driven top liquid light beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 shadow-[0_0_18px_rgba(34,211,238,0.75)] pointer-events-none"
      />

      {/* Ambient Liquid Water Canvas & Iridescent Depth Orbs */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      >
        {/* Animated Aquatic Orbs */}
        <div
          className="ambient-blob-a absolute -top-28 -left-24 h-[36rem] w-[36rem] sm:h-[48rem] sm:w-[48rem] rounded-full blur-[95px] opacity-75"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, var(--accent-glow-cyan), rgba(14, 165, 233, 0.16) 55%, transparent 76%)",
          }}
        />

        <div
          className="ambient-blob-b absolute top-[18%] -right-28 h-[34rem] w-[34rem] sm:h-[46rem] sm:w-[46rem] rounded-full blur-[105px] opacity-70"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, var(--accent-glow-violet), rgba(56, 189, 248, 0.14) 58%, transparent 78%)",
          }}
        />

        <div
          className="ambient-blob-a absolute -bottom-36 left-[22%] h-[30rem] w-[30rem] sm:h-[42rem] sm:w-[42rem] rounded-full blur-[100px] opacity-65"
          style={{
            animationDelay: "-9s",
            background:
              "radial-gradient(circle at 45% 50%, var(--accent-glow-emerald), rgba(56, 189, 248, 0.12) 55%, transparent 78%)",
          }}
        />

        {/* Live Water Caustics & Ripple Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Subtle Refractive Grid Hairline Overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 25%, #000 35%, transparent 100%)",
          }}
        />
      </div>
    </>
  );
}
