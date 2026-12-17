"use client";

import React, { useRef, useState } from "react";

interface LiquidCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  strong?: boolean;
  interactiveTilt?: boolean;
  shimmerSweep?: boolean;
  glowColor?: string;
}

export function LiquidCard({
  children,
  className = "",
  strong = false,
  interactiveTilt = false,
  shimmerSweep = false,
  glowColor = "rgba(56, 189, 248, 0.24)",
  style,
  ...props
}: LiquidCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x: px, y: py, active: true });

    if (interactiveTilt) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const paused =
        document.documentElement.getAttribute("data-motion-paused") === "true";
      if (!reduced && !paused) {
        const ry = ((px - 50) / 50) * 5;
        const rx = -((py - 50) / 50) * 5;
        setTilt({ rx, ry });
      }
    }
  };

  const handlePointerLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    if (interactiveTilt) {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        ...style,
        transform:
          interactiveTilt && (tilt.rx !== 0 || tilt.ry !== 0)
            ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : undefined,
        transition: interactiveTilt
          ? "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
          : undefined,
      }}
      className={`${strong ? "liquid-glass-strong" : "liquid-glass"} liquid-sheen overflow-hidden ${className}`}
      {...props}
    >
      {/* Curved top Liquid Glass specular reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-45"
        style={{
          background:
            "radial-gradient(120% 70% at 25% 0%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.04) 48%, transparent 72%)",
        }}
      />

      {/* Optional periodic diagonal specular light sweep */}
      {shimmerSweep && (
        <div
          aria-hidden="true"
          className="glass-sweep-beam pointer-events-none absolute inset-y-0 w-1/3"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.16) 50%, transparent 100%)",
          }}
        />
      )}

      {/* Interactive pointer-reactive chromatic refraction spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${coords.x}% ${coords.y}%, ${glowColor}, transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
