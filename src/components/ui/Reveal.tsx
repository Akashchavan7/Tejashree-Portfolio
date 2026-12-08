"use client";

import type { ReactNode } from "react";
import { m } from "framer-motion";
import { EASE } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical distance travelled, in pixels. */
  y?: number;
  /** Horizontal distance travelled, in pixels: negative slides in from the left. */
  x?: number;
};

/** Fades and slides its children into place the first time they scroll into view. */
export function Reveal({ children, className, delay = 0, y = 32, x = 0 }: RevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, x, y: x ? 0 : y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: x ? 0.9 : 1, delay, ease: EASE }}
    >
      {children}
    </m.div>
  );
}
