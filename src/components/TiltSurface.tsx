"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type TiltSurfaceProps = {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
};

/**
 * Subtle, theme-matched 2.5D pointer-reactive tilt surface.
 * Uses CSS semantic tokens only (no hardcoded colors) and caps rotation
 * to keep the "Instrumented Control Room" aesthetic sharp and restrained.
 */
export function TiltSurface({
  children,
  className,
  maxTilt = 4.5,
}: TiltSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50, active: false });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const ry = (nx - 0.5) * 2 * maxTilt;
    const rx = (0.5 - ny) * 2 * maxTilt;
    setTilt({
      rx: Math.round(rx * 100) / 100,
      ry: Math.round(ry * 100) / 100,
      px: Math.round(nx * 100),
      py: Math.round(ny * 100),
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 50, py: 50, active: false });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="scene-25d h-full"
    >
      <div
        className={cn("plane-25d relative h-full", className)}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(4px)`
            : "rotateX(0deg) rotateY(0deg) translateZ(0px)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${tilt.px}% ${tilt.py}%, color-mix(in oklch, var(--color-primary) 10%, transparent), transparent 65%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
}
