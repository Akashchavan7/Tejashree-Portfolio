"use client";

import { useEffect, useRef } from "react";
import { ClipboardList, GraduationCap, Headset, Sparkles, type LucideIcon } from "lucide-react";
import { ABOUT, INTERESTS } from "@/data/profile";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { DeskVisual } from "./DeskVisual";

const JOURNEY_ICONS: Record<(typeof ABOUT.journey)[number]["id"], LucideIcon> = {
  study: GraduationCap,
  admin: ClipboardList,
  support: Headset,
};

const JOURNEY_TINTS = [
  "from-azure-400 to-azure-600",
  "from-iris-400 to-iris-600",
  "from-magenta-400 to-magenta-600",
];

export function About() {
  const rootRef = useRef<HTMLElement>(null);

  // Scroll-linked motion: the statement inks in word by word, the path
  // between the three stages draws itself, and the desk visual levels out.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia(root);

    media.add(MOTION_OK, () => {
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: "[data-statement]", start: "top 85%", end: "bottom 50%", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        "[data-journey-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-journey]", start: "top 85%", end: "top 40%", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        "[data-desk]",
        { rotateX: 34, rotateZ: -14, y: 70 },
        {
          rotateX: 18,
          rotateZ: -7,
          y: -30,
          ease: "none",
          scrollTrigger: { trigger: "[data-desk-stage]", start: "top bottom", end: "bottom top", scrub: 0.8 },
        },
      );
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      aria-labelledby="about-title"
      className="relative z-10 -mt-px overflow-x-clip bg-night-950"
    >
      <div className="sheet bg-cloud-50 text-ink">
        <div className="container-page section-y">
          <div className="grid items-center gap-x-10 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="t-eyebrow flex items-center gap-3 text-ink-3">
                  <span className="text-iris-600">01</span>
                  <span aria-hidden className="h-px w-10 bg-ink/20" />
                  About
                </p>
              </Reveal>

              <h2
                id="about-title"
                data-statement
                className="t-display mt-7 text-[clamp(2rem,3.9vw,3.9rem)] text-ink"
              >
                {ABOUT.statement.split(" ").map((word, index) => (
                  <span key={index} data-word className="inline-block">
                    {word}
                    {" "}
                  </span>
                ))}
              </h2>

              <Reveal delay={0.1}>
                <p className="t-lead mt-8 max-w-[44rem] text-ink-2">{ABOUT.body}</p>
              </Reveal>

              <Reveal delay={0.16}>
                <ul className="mt-8 flex flex-wrap items-center gap-2.5" aria-label={INTERESTS.label}>
                  <li className="t-eyebrow mr-1 flex items-center gap-2 text-ink-3">
                    <Sparkles size={14} aria-hidden className="text-iris-600" />
                    {INTERESTS.label}
                  </li>
                  {INTERESTS.roles.map((role) => (
                    <li
                      key={role}
                      className="rounded-full bg-night-900 px-4 py-2 text-[0.88rem] font-semibold text-white"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.22}>
                <ul className="mt-4 flex flex-wrap items-center gap-2.5" aria-label="Beyond work">
                  <li className="t-eyebrow mr-1 text-ink-3">Beyond work</li>
                  {ABOUT.beyondWork.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-cloud-300 bg-white px-4 py-2 text-[0.88rem] font-medium text-ink-2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div data-desk-stage className="lg:col-span-5">
              <DeskVisual />
            </div>
          </div>

          {/* Three stages, one path. */}
          <div data-journey className="relative mt-14 lg:mt-20">
            <div
              aria-hidden
              className="absolute left-0 right-0 top-7 hidden h-px bg-cloud-300 md:block"
            />
            <div
              aria-hidden
              data-journey-line
              className="bg-brand absolute left-0 right-0 top-7 hidden h-[2px] origin-left md:block"
            />
            <ol className="grid gap-5 md:grid-cols-3 md:gap-8">
              {ABOUT.journey.map((stage, index) => {
                const Icon = JOURNEY_ICONS[stage.id];
                return (
                  <li key={stage.id}>
                    <Reveal delay={index * 0.12}>
                      <div className="relative flex gap-5 md:block">
                        <span
                          className={cn(
                            "relative grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-[0_14px_30px_-12px_rgba(90,47,208,0.7)] ring-8 ring-cloud-50",
                            JOURNEY_TINTS[index % JOURNEY_TINTS.length],
                          )}
                        >
                          <Icon size={24} aria-hidden />
                        </span>
                        <div className="md:mt-7">
                          <p className="t-eyebrow text-ink-3">{stage.period}</p>
                          <h3 className="t-display mt-2 text-[clamp(1.3rem,1.7vw,1.6rem)] text-ink">
                            {stage.title}
                          </h3>
                          <p className="mt-2 text-[0.98rem] text-ink-2">{stage.detail}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
