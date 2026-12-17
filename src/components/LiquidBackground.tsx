"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useMotionPreferences } from "./MotionPreferencesContext";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  alpha: number;
  hue: string;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export function LiquidBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const ribbonParallaxY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const sphereOneY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const sphereTwoY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const sphereRotate = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorHaloRef = useRef<HTMLDivElement>(null);
  const { isMotionPaused, effectiveTheme } = useMotionPreferences();

  // Active-Theory-inspired 3D interactive particle field + filament web + pointer shockwaves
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

    const particleCount = width < 640 ? 42 : 78;
    const darkPalette = ["56, 189, 248", "96, 165, 250", "186, 230, 253", "129, 140, 248"];
    const lightPalette = ["2, 132, 199", "37, 99, 235", "14, 165, 233", "79, 70, 229"];

    const particles: Particle3D[] = Array.from({ length: particleCount }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.3,
      y: (Math.random() - 0.5) * height * 1.3,
      z: Math.random() * 900 + 100,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      vz: -(0.35 + (i % 5) * 0.12),
      size: 1.4 + (i % 3) * 0.9,
      alpha: 0.35 + (i % 4) * 0.14,
      hue:
        effectiveTheme === "dark"
          ? darkPalette[i % darkPalette.length]
          : lightPalette[i % lightPalette.length],
    }));

    const ripples: Ripple[] = [];
    const pointer = { x: width / 2, y: height / 2, active: false, vx: 0, vy: 0 };
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let lastRippleTime = 0;

    const handleScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(scrollBoost + dy * 0.04, 6.5);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handlePointerMove = (e: PointerEvent) => {
      pointer.vx = e.clientX - pointer.x;
      pointer.vy = e.clientY - pointer.y;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = e.pointerType === "mouse";

      if (cursorHaloRef.current && e.pointerType === "mouse") {
        cursorHaloRef.current.style.opacity = "1";
        cursorHaloRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      if (isMotionPaused || reducedMotion) return;
      const now = performance.now();
      if (now - lastRippleTime < 110) return;
      lastRippleTime = now;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 135,
        alpha: effectiveTheme === "dark" ? 0.24 : 0.2,
      });
      if (ripples.length > 9) ripples.shift();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (isMotionPaused || reducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: 210,
        alpha: effectiveTheme === "dark" ? 0.42 : 0.3,
      });
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      if (cursorHaloRef.current) {
        cursorHaloRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    let rafId = 0;
    const focalLength = 520;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = effectiveTheme === "dark";
      const cx = width / 2;
      const cy = height / 2;
      scrollBoost *= 0.92;

      const projected: { sx: number; sy: number; r: number; a: number; hue: string }[] = [];

      for (const p of particles) {
        if (!isMotionPaused && !reducedMotion) {
          p.x += p.vx + (pointer.active ? (pointer.x - cx) * 0.00035 : 0);
          p.y += p.vy + (pointer.active ? (pointer.y - cy) * 0.00035 : 0);
          p.z += p.vz - scrollBoost;

          if (p.z < 60) {
            p.z = 960;
            p.x = (Math.random() - 0.5) * width * 1.3;
            p.y = (Math.random() - 0.5) * height * 1.3;
          }
          if (p.x > width * 0.85) p.x = -width * 0.85;
          if (p.x < -width * 0.85) p.x = width * 0.85;
          if (p.y > height * 0.85) p.y = -height * 0.85;
          if (p.y < -height * 0.85) p.y = height * 0.85;
        }

        const scale = focalLength / p.z;
        let sx = cx + p.x * scale;
        let sy = cy + p.y * scale;

        // Interactive cursor magnetic swirl / repulsion near pointer
        if (pointer.active && !isMotionPaused && !reducedMotion) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            const push = ((170 - dist) / 170) * 22;
            sx += (dx / dist) * push;
            sy += (dy / dist) * push;
          }
        }

        const r = Math.max(0.7, p.size * scale);
        const depthAlpha = Math.min(1, (1000 - p.z) / 700) * p.alpha;

        if (sx >= -40 && sx <= width + 40 && sy >= -40 && sy <= height + 40) {
          projected.push({ sx, sy, r, a: depthAlpha, hue: p.hue });
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue}, ${dark ? depthAlpha : depthAlpha * 0.85})`;
          ctx.fill();
        }
      }

      // Connect nearby particles with luminous energy filaments (constellation mesh)
      const maxConnectDist = width < 640 ? 95 : 135;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < maxConnectDist) {
            const lineAlpha = (1 - dist / maxConnectDist) * (dark ? 0.22 : 0.16);
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `rgba(${a.hue}, ${lineAlpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Connect particles near cursor directly to pointer
        if (pointer.active) {
          const pDist = Math.hypot(a.sx - pointer.x, a.sy - pointer.y);
          if (pDist < 165) {
            const pAlpha = (1 - pDist / 165) * (dark ? 0.36 : 0.26);
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${a.hue}, ${pAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Pointer & click liquid shockwave ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = dark
          ? `rgba(125, 211, 252, ${r.alpha})`
          : `rgba(14, 165, 233, ${r.alpha * 0.75})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        r.radius += 2.6;
        r.alpha *= 0.955;
        if (r.radius >= r.maxRadius || r.alpha < 0.01) {
          ripples.splice(i, 1);
        }
      }

      if (!isMotionPaused && !reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("mouseleave", handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMotionPaused, effectiveTheme]);

  return (
    <>
      {/* Scroll-driven top laser progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-sky-400 via-blue-500 to-sky-300 shadow-[0_0_16px_rgba(56,189,248,0.65)] pointer-events-none"
      />

      {/* Desktop Pointer Liquid Aura */}
      <div
        ref={cursorHaloRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 z-30 h-56 w-56 rounded-full pointer-events-none opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(59, 130, 246, 0.05) 42%, transparent 72%)",
        }}
      />

      {/* Parallax Liquid Wallpaper + 3D Particle Constellation Field */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      >
        <motion.div
          style={isMotionPaused ? undefined : { y: ribbonParallaxY }}
          className="absolute -inset-y-24 inset-x-0"
        >
          <svg
            className="h-full w-full"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            style={{ filter: "blur(3px)" }}
          >
            <defs>
              <linearGradient id="mac-ribbon-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--wallpaper-ribbon-1-start)" />
                <stop offset="50%" stopColor="var(--wallpaper-ribbon-1-mid)" />
                <stop offset="100%" stopColor="var(--wallpaper-ribbon-1-end)" />
              </linearGradient>
              <linearGradient id="mac-ribbon-2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--wallpaper-ribbon-2-start)" />
                <stop offset="55%" stopColor="var(--wallpaper-ribbon-2-mid)" />
                <stop offset="100%" stopColor="var(--wallpaper-ribbon-2-end)" />
              </linearGradient>
              <linearGradient id="mac-ribbon-3" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--wallpaper-ribbon-3-start)" />
                <stop offset="100%" stopColor="var(--wallpaper-ribbon-3-end)" />
              </linearGradient>
              <radialGradient id="mac-sphere-grad" cx="32%" cy="30%" r="70%">
                <stop offset="0%" stopColor="var(--wallpaper-sphere-highlight)" />
                <stop offset="52%" stopColor="var(--wallpaper-sphere-mid)" />
                <stop offset="100%" stopColor="var(--wallpaper-sphere-edge)" />
              </radialGradient>
            </defs>

            <path
              d="M-120 640 C 260 420, 520 760, 920 460 C 1180 265, 1340 310, 1560 120 L 1560 960 L -120 960 Z"
              fill="url(#mac-ribbon-1)"
            />
            <path
              d="M-100 180 C 280 340, 620 40, 1020 260 C 1240 380, 1380 260, 1560 320 L 1560 -60 L -100 -60 Z"
              fill="url(#mac-ribbon-2)"
            />
            <path
              d="M 180 -60 C 480 260, 760 420, 1280 960 L 960 960 C 560 520, 280 320, -60 -60 Z"
              fill="url(#mac-ribbon-3)"
            />

            <circle cx="240" cy="230" r="120" fill="url(#mac-sphere-grad)" />
            <circle cx="1140" cy="270" r="170" fill="url(#mac-sphere-grad)" />
            <circle cx="720" cy="640" r="150" fill="url(#mac-sphere-grad)" />
            <circle cx="1290" cy="760" r="100" fill="url(#mac-sphere-grad)" />
          </svg>
        </motion.div>

        <motion.div
          style={isMotionPaused ? undefined : { y: sphereOneY, rotate: sphereRotate }}
          className="ambient-blob-a absolute top-[12%] left-[16%] h-60 w-60 sm:h-76 sm:w-76 rounded-full blur-[10px] opacity-75"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle at 32% 28%, var(--wallpaper-sphere-highlight), var(--wallpaper-sphere-mid) 58%, transparent 100%)",
            }}
          />
        </motion.div>

        <motion.div
          style={isMotionPaused ? undefined : { y: sphereTwoY, rotate: sphereRotate }}
          className="ambient-blob-b absolute top-[46%] right-[14%] h-68 w-68 sm:h-84 sm:w-84 rounded-full blur-[12px] opacity-70"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, var(--wallpaper-sphere-highlight), var(--wallpaper-sphere-mid) 58%, transparent 100%)",
            }}
          />
        </motion.div>

        {/* Interactive 3D Particle Constellation & Shockwave Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>
    </>
  );
}
