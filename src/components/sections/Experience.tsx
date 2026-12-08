"use client";

import { useEffect, useRef } from "react";
import { Check, MapPin } from "lucide-react";
import { EXPERIENCE } from "@/data/experience";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/gsap";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  const rootRef = useRef<HTMLElement>(null);

  // The rail fills as the list scrolls past, and each node lights up as its
  // role reaches the reading line. Without motion, everything is simply lit.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-node]"));
    const media = gsap.matchMedia(root);

    media.add(
      { motion: MOTION_OK, reduce: "(prefers-reduced-motion: reduce)" },
      (context) => {
        if (context.conditions?.reduce) {
          nodes.forEach((node) => (node.dataset.active = "true"));
          return;
        }
        gsap.fromTo(
          "[data-rail-fill]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-rail]", start: "top 62%", end: "bottom 62%", scrub: 0.5 },
          },
        );
        nodes.forEach((node) => {
          ScrollTrigger.create({
            trigger: node,
            start: "top 62%",
            onEnter: () => (node.dataset.active = "true"),
            onLeaveBack: () => (node.dataset.active = "false"),
          });
        });
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="experience"
      aria-labelledby="experience-title"
      className="relative z-10 overflow-x-clip bg-cloud-100 text-ink"
    >
      <div className="container-page section-y">
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                id="experience-title"
                index="02"
                eyebrow="Experience"
                title="Experience"
                lead="From keeping data accurate to keeping systems running."
              />
            </div>
          </div>

          <div data-rail className="relative lg:col-span-8">
            <div aria-hidden className="absolute bottom-6 left-[1.05rem] top-3 w-px bg-cloud-300 md:left-[1.3rem]" />
            <div
              aria-hidden
              data-rail-fill
              className="absolute bottom-6 left-[1.05rem] top-3 w-[2px] origin-top -translate-x-[0.5px] bg-gradient-to-b from-azure-500 via-iris-500 to-magenta-500 md:left-[1.3rem]"
            />

            <ol className="space-y-8 md:space-y-10">
              {EXPERIENCE.map((role, index) => (
                <li key={role.id} className="relative pl-12 md:pl-16">
                  <span
                    data-node
                    data-active="false"
                    aria-hidden
                    className="group absolute left-0 top-2 grid size-9 place-items-center rounded-full border border-cloud-300 bg-white transition-all duration-700 data-[active=true]:border-transparent data-[active=true]:bg-night-900 data-[active=true]:shadow-[0_0_0_7px_rgba(138,92,255,0.16)] md:size-11"
                  >
                    <span className="size-2.5 rounded-full bg-cloud-300 transition-all duration-700 group-data-[active=true]:scale-125 group-data-[active=true]:bg-magenta-400" />
                  </span>

                  <Reveal delay={index * 0.05} x={56}>
                    <article className="card-paper spotlight group/card relative overflow-hidden p-6 transition-transform duration-700 hover:-translate-y-1 md:p-9">
                      <div
                        aria-hidden
                        className="bg-brand absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-700 group-hover/card:scale-x-100"
                      />
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="t-eyebrow text-ink-3">
                          {role.start} to {role.end}
                        </p>
                        {role.current ? (
                          <span className="inline-flex items-center gap-2 rounded-full bg-night-900 px-3 py-1 text-[0.72rem] font-semibold text-white">
                            <span className="signal-dot" aria-hidden />
                            Current
                          </span>
                        ) : null}
                      </div>

                      <h3 className="t-display mt-4 text-[clamp(1.5rem,2.2vw,2.1rem)] text-ink">{role.role}</h3>
                      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[1.02rem] font-semibold text-iris-600">
                        {role.company}
                        <span className="inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-ink-3">
                          <MapPin size={14} aria-hidden />
                          {role.location}
                        </span>
                      </p>

                      <ul className="mt-7 grid gap-x-8 gap-y-3.5 md:grid-cols-2">
                        {role.points.map((point) => (
                          <li key={point} className="flex gap-3 text-[0.98rem] leading-relaxed text-ink-2">
                            <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-iris-500/12 text-iris-600">
                              <Check size={12} strokeWidth={3} aria-hidden />
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-7 flex flex-wrap gap-2" aria-label="Focus areas">
                        {role.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-cloud-200 bg-cloud-50 px-3.5 py-1.5 text-[0.8rem] font-medium text-ink-2"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
