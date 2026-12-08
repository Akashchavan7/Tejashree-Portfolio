"use client";

import { m } from "framer-motion";
import { Languages as LanguagesIcon } from "lucide-react";
import { EDUCATION } from "@/data/education";
import { LANGUAGES } from "@/data/profile";
import { EASE } from "@/lib/utils";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SnapCarousel, SnapSlide } from "@/components/ui/SnapCarousel";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative z-10 overflow-x-clip bg-cloud-100 text-ink"
    >
      <div className="container-page section-y">
        <SectionHeading
          id="education-title"
          index="04"
          eyebrow="Education"
          title="Education"
          lead="Computer science at both degree levels."
        />

        <ol className="mt-14 border-t border-cloud-300">
          {EDUCATION.map((item, index) => (
            <li key={item.id} className="border-b border-cloud-300">
              <Reveal delay={index * 0.06} x={index % 2 === 0 ? -48 : 48}>
                <div className="group relative grid items-center gap-x-8 gap-y-4 py-8 transition-[padding] duration-500 hover:px-4 md:grid-cols-12 md:py-10 lg:hover:px-8">
                  <div
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-3xl bg-white opacity-0 shadow-[0_30px_60px_-40px_rgba(26,22,90,0.4)] transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <p className="t-eyebrow text-ink-3 md:col-span-2">{item.period}</p>

                  <div className="md:col-span-6">
                    <h3 className="t-display text-[clamp(1.5rem,2.3vw,2.25rem)] text-ink">
                      {item.degree}{" "}
                      <span className="t-serif text-[0.86em] font-normal tracking-normal text-ink-2">
                        {item.field}
                      </span>
                    </h3>
                    <p className="mt-2 text-[1rem] font-medium text-ink-2">{item.place}</p>
                  </div>

                  <div className="md:col-span-4">
                    <p className="t-display text-right text-[clamp(1.7rem,2.6vw,2.6rem)]">
                      <CountUp value={item.percentage} decimals={2} suffix="%" className="text-brand" />
                    </p>
                    {/* The percentage, drawn to scale. */}
                    <div aria-hidden className="mt-3 h-1.5 overflow-hidden rounded-full bg-cloud-200">
                      <m.div
                        className="bg-brand h-full origin-left rounded-full"
                        style={{ width: `${item.percentage}%` }}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                        transition={{ duration: 1.6, delay: 0.15, ease: EASE }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Languages */}
        <div className="mt-14 lg:mt-20" role="group" aria-labelledby="languages-title">
          <Reveal>
            <h3 id="languages-title" className="t-eyebrow flex items-center gap-3 text-ink-3">
              <LanguagesIcon size={16} aria-hidden className="text-iris-600" />
              Languages
            </h3>
          </Reveal>
          <div className="mt-6">
            <SnapCarousel label="Languages" gridColumns={3} className="md:gap-4">
              {LANGUAGES.map((language) => (
                <SnapSlide key={language.name} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-[1.75rem] border border-cloud-300 bg-white p-7 transition-colors duration-500 hover:border-transparent md:p-9">
                    <div
                      aria-hidden
                      className="bg-brand absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                    />
                    <div className="relative">
                      <p
                        lang={language.lang}
                        className="t-display text-[clamp(1.9rem,2.9vw,2.9rem)] leading-[1.1] text-ink transition-colors duration-500 group-hover:text-white"
                      >
                        {language.native}
                      </p>
                      <p className="mt-3 text-[0.95rem] font-semibold text-ink-3 transition-colors duration-500 group-hover:text-white/85">
                        {language.name}
                      </p>
                    </div>
                  </div>
                </SnapSlide>
              ))}
            </SnapCarousel>
          </div>
        </div>
      </div>
    </section>
  );
}
