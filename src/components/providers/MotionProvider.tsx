"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { EASE } from "@/lib/utils";

/**
 * Loads only the animation features the site uses, and makes every Framer
 * Motion animation honour the visitor's reduced-motion setting.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.9, ease: EASE }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
