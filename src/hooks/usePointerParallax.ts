"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";

const SPRING = { stiffness: 60, damping: 18, mass: 0.7 };

/**
 * Pointer position across the viewport as two sprung motion values, each
 * from -1 to 1. Goes quiet once the page has scrolled past the first screen.
 */
export function usePointerParallax(enabled: boolean) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const px = useSpring(x, SPRING);
  const py = useSpring(y, SPRING);

  useEffect(() => {
    const reset = () => {
      x.set(0);
      y.set(0);
    };

    if (!enabled) {
      reset();
      return;
    }

    const onMove = (event: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      x.set(nx);
      y.set(ny);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [enabled, x, y]);

  return { px, py };
}
