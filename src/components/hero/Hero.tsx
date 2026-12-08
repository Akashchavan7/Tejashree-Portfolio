"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { HERO, PROFILE } from "@/data/profile";
import type { Portrait } from "@/lib/portrait";
import { cn } from "@/lib/utils";
import { FINE_POINTER, useMediaQuery } from "@/hooks/useMediaQuery";
import { usePointerParallax } from "@/hooks/usePointerParallax";
import { Magnetic } from "@/components/ui/Magnetic";
import { ScrollCue } from "./ScrollCue";

const CTA_WRAP = "w-full sm:w-auto lg:w-full lg:@min-[78rem]:w-auto";
const CTA = "group w-full lg:min-h-12 lg:gap-2.5 lg:px-4 lg:text-[0.88rem]";

/** Entrance delay for the CSS animations, in seconds. */
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/**
 * The entrance is plain CSS, so the name and portrait paint as soon as the
 * page arrives instead of waiting for scripts. Framer Motion only adds the
 * pointer and scroll parallax on top.
 */
export function Hero({ portrait }: { portrait: Portrait | null }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const finePointer = useMediaQuery(FINE_POINTER);
  const { px, py } = usePointerParallax(finePointer && !reduceMotion);

  // Function mappers keep these on the JS scroll value. The range form is
  // handed to a native view timeline, which counts the page's scroll-padding
  // and would leave the hero slightly dimmed before any scrolling.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const shade = useTransform(scrollYProgress, (v) => (reduceMotion ? 0 : v * 0.8));

  // Depth without a 3D scene: the name sits behind and drifts against the
  // pointer, the portrait sits in front and follows it. On scroll the name
  // sinks while the portrait holds its place.
  const nameX = useTransform(px, (v) => v * -14);
  const nameY = useTransform(
    [py, scrollYProgress],
    ([p, s]: number[]) => p * -8 + (reduceMotion ? 0 : s * 130),
  );
  const portraitX = useTransform(px, (v) => v * 9);
  const portraitY = useTransform(py, (v) => v * 5);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-hidden bg-night-950 text-mist"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid-fade absolute inset-0 opacity-70" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night-900 to-transparent" />
      </div>

      <div className="container-page">
        {/* Sizes inside the stage are in container units, so the composition
            keeps its proportions at every width. */}
        <div className="@container">
          <div className="relative flex flex-col items-center pb-10 pt-24 lg:min-h-[max(100svh,42rem)] lg:pb-0 lg:pt-[6.25rem]">
            <p
              className="hero-fade t-eyebrow flex items-center gap-3.5 text-center text-mist-2"
              style={delay(0.45)}
            >
              <span aria-hidden className="hidden h-px w-10 bg-white/25 sm:block" />
              {HERO.eyebrow.join(" · ")}
              <span aria-hidden className="hidden h-px w-10 bg-white/25 sm:block" />
            </p>

            {/* The name. One line behind the portrait; first and last name
                stacked when it has the stage to itself. */}
            <m.div className="mt-5 lg:mt-6" style={{ x: nameX, y: nameY }}>
              <h1
                id="hero-title"
                className="hero-name whitespace-nowrap text-center font-display font-extrabold uppercase text-white"
              >
                <span className="sr-only">{PROFILE.name}</span>
                <span aria-hidden className="rise-clip">
                  <span className="hero-rise block" style={delay(0.5)}>
                    {PROFILE.firstName}
                  </span>
                </span>
                {portrait ? null : (
                  <span aria-hidden className="rise-clip">
                    <span className="hero-rise hero-name-hollow block" style={delay(0.62)}>
                      {PROFILE.lastName}
                    </span>
                  </span>
                )}
              </h1>
            </m.div>

            {portrait ? (
              <div
                className="hero-fade relative -mt-[20cqw] h-[114cqw] w-full max-w-[32rem] lg:-mt-[7.5cqw] lg:h-auto lg:min-h-[20rem] lg:w-[46cqw] lg:max-w-none lg:flex-1"
                style={delay(0.6)}
              >
                {/* A soft light behind her. */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-[16%] h-[120%] w-[150%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(138,92,255,0.26)_0%,rgba(63,109,255,0.09)_52%,rgba(63,109,255,0)_100%)]"
                />
                <m.div
                  className="absolute inset-0 [mask-image:linear-gradient(180deg,#000_74%,transparent_100%)]"
                  style={{ x: portraitX, y: portraitY }}
                >
                  {portrait.mode === "cutout" ? (
                    <Image
                      src={portrait.src}
                      alt={`${PROFILE.name}, ${PROFILE.title}`}
                      fill
                      priority
                      draggable={false}
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="select-none object-contain object-bottom"
                    />
                  ) : (
                    // An ordinary photograph sits in an arch instead.
                    <div className="absolute bottom-0 left-1/2 aspect-[3/4] h-[94%] -translate-x-1/2 overflow-hidden rounded-t-full ring-1 ring-white/15">
                      <Image
                        src={portrait.src}
                        alt={`${PROFILE.name}, ${PROFILE.title}`}
                        fill
                        priority
                        draggable={false}
                        sizes="(min-width: 1024px) 34vw, 80vw"
                        className="select-none object-cover object-[50%_18%]"
                      />
                    </div>
                  )}
                </m.div>
              </div>
            ) : (
              // Room for the two bottom blocks, so they never climb into the name.
              <div aria-hidden className="h-12 lg:h-auto lg:min-h-[25cqw] lg:flex-1" />
            )}

            {/* Statement, bottom left. */}
            <div
              className={cn(
                "relative z-10 w-full max-w-[34rem] text-center lg:absolute lg:bottom-[5.5cqw] lg:left-0 lg:mt-0 lg:w-[27cqw] lg:max-w-none lg:text-left",
                portrait && "-mt-10",
              )}
            >
              <p className="font-display text-[clamp(1.6rem,7cqw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white lg:text-[clamp(1.4rem,2.35cqw,2.6rem)] lg:leading-[1.1]">
                {HERO.tagline.map((part, index) => (
                  <span
                    key={`${part.text}-${index}`}
                    className={cn(
                      "hero-fade inline-block",
                      index < HERO.tagline.length - 1 && "mr-[0.24em]",
                      "accent" in part && part.accent && "text-brand",
                    )}
                    style={delay(0.8 + index * 0.05)}
                  >
                    {part.text}
                  </span>
                ))}
              </p>
              <p
                className="hero-fade mt-6 hidden items-center gap-3 text-[0.82rem] font-medium text-mist-2 lg:flex"
                style={delay(1.1)}
              >
                <span aria-hidden className="signal-dot shrink-0" />
                {HERO.current}
              </p>
            </div>

            {/* Introduction and actions, bottom right. */}
            <div
              className="hero-fade relative z-10 mt-5 w-full max-w-[34rem] text-center lg:absolute lg:bottom-[5.5cqw] lg:right-0 lg:mt-0 lg:w-[30cqw] lg:max-w-none lg:text-left"
              style={delay(0.95)}
            >
              <p className="text-[0.98rem] leading-[1.6] text-mist-2 sm:text-base lg:text-[clamp(0.9rem,1.12cqw,1.1rem)]">
                {HERO.intro}
              </p>
              {/* Side by side where the column is wide enough, stacked at equal width where it is not. */}
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center lg:mt-[clamp(1.1rem,2cqw,2rem)] lg:flex-col lg:justify-start lg:@min-[78rem]:flex-row">
                <Magnetic className={CTA_WRAP}>
                  <a href={HERO.primaryCta.href} className={cn("btn btn-brand", CTA)}>
                    {HERO.primaryCta.label}
                    <span className="btn-badge bg-white text-azure-600 transition-transform duration-500 group-hover:translate-x-1 lg:size-[1.65rem]">
                      <ArrowRight size={15} aria-hidden strokeWidth={2.5} />
                    </span>
                  </a>
                </Magnetic>
                <Magnetic className={CTA_WRAP}>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className={cn("btn btn-glass", CTA)}
                  >
                    {HERO.secondaryCta.label}
                    <span className="btn-badge bg-white/15 text-white transition-transform duration-500 group-hover:translate-y-0.5 lg:size-[1.65rem]">
                      <Download size={14} aria-hidden strokeWidth={2.5} />
                    </span>
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* With no portrait on the stage, the centre carries the scroll cue. */}
            {portrait ? null : (
              <div
                className="hero-fade absolute bottom-[5.5cqw] left-1/2 hidden -translate-x-1/2 lg:block"
                style={delay(1.15)}
              >
                <ScrollCue href={HERO.primaryCta.href} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Darkens the hero as the next section slides over it. */}
      <m.div
        aria-hidden
        data-shade
        className="pointer-events-none absolute inset-0 z-50 bg-night-950"
        style={{ opacity: shade }}
      />
    </section>
  );
}
