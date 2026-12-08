import { PROFILE } from "@/data/profile";

/**
 * A brief curtain that lifts to reveal the page. Animated in CSS alone, so it
 * never waits on scripts, and removed entirely for reduced motion.
 */
export function IntroCurtain() {
  return (
    <div className="curtain" aria-hidden>
      <div className="curtain-mark flex flex-col items-center gap-4">
        <span className="font-display text-6xl font-extrabold tracking-[-0.04em] text-mist">
          {PROFILE.initials.charAt(0)}
          <span className="text-brand">{PROFILE.initials.charAt(1)}</span>
        </span>
        <span className="t-eyebrow text-mist-3">{PROFILE.title}</span>
      </div>
    </div>
  );
}
