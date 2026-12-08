import type Lenis from "lenis";

// Handle on the smooth-scroll instance, so overlays can pause page scrolling.
export const scroller = { lenis: null as Lenis | null };

export function lockScroll() {
  scroller.lenis?.stop();
  document.documentElement.style.overflow = "hidden";
}

export function unlockScroll() {
  document.documentElement.style.overflow = "";
  scroller.lenis?.start();
}
