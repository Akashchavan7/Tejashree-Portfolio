"use client";

import type { PointerEvent, ReactNode } from "react";
import { m, useReducedMotion, useSpring } from "framer-motion";
import { FINE_POINTER, useMediaQuery } from "@/hooks/useMediaQuery";

const SPRING = { stiffness: 200, damping: 16, mass: 0.4 };

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** How far the content follows the cursor, as a fraction of the offset. */
  strength?: number;
};

/** Pulls its content a little towards the cursor while hovered. */
export function Magnetic({ children, className, strength = 0.28 }: MagneticProps) {
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);
  const finePointer = useMediaQuery(FINE_POINTER);
  const reduceMotion = useReducedMotion();
  const enabled = finePointer && !reduceMotion;

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      className={className}
      style={{ x, y, display: "inline-flex" }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </m.div>
  );
}
