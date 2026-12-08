"use client";

import type { PointerEvent, ReactNode } from "react";
import { m, useReducedMotion, useSpring } from "framer-motion";
import { FINE_POINTER, useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const SPRING = { stiffness: 180, damping: 18, mass: 0.5 };

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees. */
  max?: number;
};

/**
 * Leans towards the cursor in 3D and exposes its position as --gx / --gy
 * for a spotlight. Stays flat for touch input and reduced motion.
 */
export function TiltCard({ children, className, max = 7 }: TiltCardProps) {
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const finePointer = useMediaQuery(FINE_POINTER);
  const reduceMotion = useReducedMotion();
  const enabled = finePointer && !reduceMotion;

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    if (!enabled) return;
    rotateY.set((px - 0.5) * 2 * max);
    rotateX.set((0.5 - py) * 2 * max);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <m.div
      className={cn("relative", className)}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </m.div>
  );
}
