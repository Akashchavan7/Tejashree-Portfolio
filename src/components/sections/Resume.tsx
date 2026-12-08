"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";

export function Resume() {
  const rootRef = useRef<HTMLElement>(null);

  // The sheet starts tipped back and settles upright as it scrolls into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia(root);

    media.add(MOTION_OK, () => {
      gsap.fromTo(
        "[data-sheet]",
        { rotateX: 32, y: 90, scale: 0.92 },
        {
          rotateX: 0,
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-sheet-stage]", start: "top 95%", end: "top 30%", scrub: 0.7 },
        },
      );
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="resume"
      aria-labelledby="resume-title"
      className="grain relative z-10 overflow-hidden bg-night-900 text-mist"
    >
      <div aria-hidden className="absolute inset-0">
        <div className="aurora left-[48%] top-[4%] size-[44vw] min-h-[20rem] min-w-[20rem] bg-iris-600" />
        <div
          className="aurora bottom-[-30%] left-[-10%] size-[36vw] min-h-[18rem] min-w-[18rem] bg-azure-600"
          style={{ animationDelay: "-10s" }}
        />
        <div className="bg-grid-fade absolute inset-0" />
      </div>

      <div className="container-page section-y relative">
        <div className="grid items-center gap-x-10 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="resume-title"
              index="05"
              eyebrow="Resume"
              title="Resume"
              lead="Everything on this page, on one page."
              tone="dark"
            />

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="btn btn-brand group w-full sm:w-auto"
                  >
                    Download PDF
                    <span className="btn-badge bg-white text-azure-600 transition-transform duration-500 group-hover:translate-y-0.5">
                      <Download size={15} aria-hidden strokeWidth={2.5} />
                    </span>
                  </a>
                </Magnetic>
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-glass group w-full sm:w-auto"
                  >
                    Open in a new tab
                    <span className="btn-badge bg-white/15 text-white transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <ArrowUpRight size={16} aria-hidden strokeWidth={2.5} />
                    </span>
                  </a>
                </Magnetic>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <p className="mt-8 flex items-center gap-3 text-[0.88rem] text-mist-2">
                <FileText size={17} aria-hidden className="text-iris-300" />
                PDF, one page, A4
              </p>
            </Reveal>
          </div>

          <div data-sheet-stage className="[perspective:1600px] lg:col-span-7">
            <div data-sheet className="mx-auto max-w-[29rem] [transform-style:preserve-3d]">
              <TiltCard max={5}>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${PROFILE.name}'s resume in a new tab`}
                  className="spotlight group relative block overflow-hidden rounded-2xl bg-white shadow-[0_60px_120px_-40px_rgba(2,3,20,0.95),0_0_0_1px_rgba(255,255,255,0.14)]"
                >
                  <Image
                    src={PROFILE.resumePreview}
                    alt={`Preview of ${PROFILE.name}'s one-page resume`}
                    width={1400}
                    height={1980}
                    sizes="(min-width: 1024px) 29rem, 92vw"
                    className="h-auto w-full"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-night-900/92 py-4 text-[0.9rem] font-semibold text-white backdrop-blur transition-transform duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                    View full size
                    <ArrowUpRight size={16} aria-hidden />
                  </span>
                </a>
              </TiltCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
