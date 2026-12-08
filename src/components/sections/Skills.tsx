"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  Clock,
  Headset,
  Puzzle,
  Sheet,
  Shuffle,
  Table2,
  Ticket,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SKILLS, SKILL_GROUPS, type SkillGroupId, type SkillIcon } from "@/data/skills";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SnapCarousel, SnapSlide } from "@/components/ui/SnapCarousel";

const ICONS: Record<SkillIcon, LucideIcon> = {
  headset: Headset,
  wrench: Wrench,
  ticket: Ticket,
  activity: Activity,
  sheet: Sheet,
  table: Table2,
  puzzle: Puzzle,
  users: Users,
  clock: Clock,
  shuffle: Shuffle,
};

const GROUP_TINT: Record<SkillGroupId, string> = {
  support: "from-azure-400 to-azure-600",
  tools: "from-iris-400 to-iris-600",
  strengths: "from-magenta-400 to-magenta-600",
};

/** The light each card is lit with, in its group's colour. */
const GROUP_GLOW: Record<SkillGroupId, string> = {
  support: "bg-[radial-gradient(circle_at_78%_8%,rgba(63,109,255,0.55),rgba(63,109,255,0)_62%)]",
  tools: "bg-[radial-gradient(circle_at_78%_8%,rgba(138,92,255,0.55),rgba(138,92,255,0)_62%)]",
  strengths: "bg-[radial-gradient(circle_at_78%_8%,rgba(255,79,163,0.5),rgba(255,79,163,0)_62%)]",
};

const GROUP_LABEL: Record<SkillGroupId, string> = Object.fromEntries(
  SKILL_GROUPS.map((group) => [group.id, group.label]),
) as Record<SkillGroupId, string>;

type Filter = "all" | SkillGroupId;

const FILTERS: Array<{ id: Filter; label: string }> = [{ id: "all", label: "All" }, ...SKILL_GROUPS];

export function Skills() {
  const [filter, setFilter] = useState<Filter>("all");
  // Choosing a group swings the arc round to its first skill and dims the rest.
  const focusIndex = useMemo(
    () =>
      filter === "all"
        ? 0
        : Math.max(
            0,
            SKILLS.findIndex((skill) => skill.group === filter),
          ),
    [filter],
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-y relative z-10 overflow-x-clip bg-cloud-50 text-ink"
    >
      <div className="container-page">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="skills-title"
            index="03"
            eyebrow="Skills"
            title="Skills"
            lead="What I bring to a support desk, and the tools I work in."
          />

          <Reveal delay={0.15}>
            <div
              role="group"
              aria-label="Filter skills"
              className="grid w-full grid-cols-4 gap-1 rounded-2xl border border-cloud-200 bg-white p-1.5 sm:inline-flex sm:w-auto sm:gap-1.5"
            >
              {FILTERS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={filter === option.id}
                  onClick={() => setFilter(option.id)}
                  className={cn(
                    "min-h-11 rounded-xl px-1 py-2.5 text-[0.84rem] font-semibold transition-colors duration-300 sm:px-5 sm:text-[0.9rem]",
                    filter === option.id ? "bg-night-900 text-white" : "text-ink-2 hover:bg-cloud-100",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full width, so the curve runs off both edges of the page. */}
      <div className="mt-10 md:mt-14">
        <SnapCarousel
          label="Skills"
          arc
          loop
          autoplay
          focusIndex={focusIndex}
          controlsClassName="container-page"
        >
          {SKILLS.map((skill, index) => {
            const Icon = ICONS[skill.icon];
            const dimmed = filter !== "all" && filter !== skill.group;
            return (
              <SnapSlide key={skill.id}>
                <article
                  aria-label={`${skill.name}, ${index + 1} of ${SKILLS.length}`}
                  className={cn(
                    "transition-[opacity,filter] duration-500",
                    dimmed && "opacity-35 saturate-0",
                  )}
                >
                  <div className="group relative flex aspect-[4/5] flex-col overflow-hidden rounded-[1.6rem] bg-night-900 p-6 text-mist shadow-[0_40px_70px_-34px_rgba(10,12,32,0.75)] ring-1 ring-white/10 md:p-7">
                    <div aria-hidden className={cn("absolute inset-0", GROUP_GLOW[skill.group])} />
                    <div aria-hidden className="bg-grid-fade absolute inset-0 opacity-60" />

                    <div className="relative flex items-center justify-between">
                      <span className="t-eyebrow tabular-nums text-mist-3">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[0.72rem] font-medium text-mist-2">
                        {GROUP_LABEL[skill.group]}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "relative mx-auto my-auto grid size-20 place-items-center rounded-[1.6rem] bg-gradient-to-br text-white shadow-[0_24px_44px_-16px_rgba(138,92,255,0.8)] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-105 md:size-24",
                        GROUP_TINT[skill.group],
                      )}
                    >
                      <Icon className="size-9 md:size-10" strokeWidth={1.6} aria-hidden />
                    </span>

                    <p className="relative text-[0.9rem] leading-relaxed text-mist-2">{skill.detail}</p>
                  </div>

                  <h3 className="mt-5 text-center font-display text-[1.08rem] font-medium tracking-[-0.01em] text-ink md:text-[1.2rem]">
                    {skill.name}
                  </h3>
                </article>
              </SnapSlide>
            );
          })}
        </SnapCarousel>
      </div>
    </section>
  );
}
