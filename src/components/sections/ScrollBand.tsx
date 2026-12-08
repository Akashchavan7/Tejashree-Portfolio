"use client";

import { useEffect, useRef } from "react";
import { Sparkle } from "lucide-react";
import { SKILLS } from "@/data/skills";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const ROWS = [SKILLS.slice(0, 5), SKILLS.slice(5)];

/** Two rows of skill names that slide against each other as the page scrolls. */
export function ScrollBand() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia(root);

    media.add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>("[data-band-row]").forEach((row, index) => {
        const from = index % 2 === 0 ? 0 : -22;
        const to = index % 2 === 0 ? -22 : 0;
        gsap.fromTo(
          row,
          { xPercent: from },
          {
            xPercent: to,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });
    });

    return () => media.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="relative z-10 overflow-hidden bg-night-900 py-12 md:py-16"
    >
      <div className="aurora left-[20%] top-[-80%] size-[36vw] bg-iris-600 opacity-40" />
      <div className="aurora right-[6%] top-[10%] size-[26vw] bg-magenta-600 opacity-25" />
      <div className="relative space-y-3 md:space-y-5">
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} data-band-row className="flex w-max items-center gap-6 whitespace-nowrap md:gap-10">
            {[...row, ...row].map((skill, index) => (
              <span key={`${skill.id}-${index}`} className="flex items-center gap-6 md:gap-10">
                <span
                  className={cn(
                    "t-display text-[clamp(1.8rem,3.6vw,3.6rem)]",
                    (index + rowIndex) % 2 === 0 ? "text-white" : "text-brand",
                  )}
                >
                  {skill.name}
                </span>
                <Sparkle className="size-6 text-magenta-400 md:size-9" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
