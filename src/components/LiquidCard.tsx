"use client";

import React, { useRef, useState } from "react";

interface LiquidCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  strong?: boolean;
  interactiveTilt?: boolean;
  glowColor?: string;
}

export function LiquidCard({
  children,
  className = "",
  strong = false,
  interactiveTilt = false,
  glowColor = "rgba(56, 189, 248, 0.22)",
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
        const ry = ((px - 50) / 50) * 4.5;
        const rx = -((py - 50) / 50) * 4.5;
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
      {/* Interactive pointer-reactive specular refraction layer */}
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
