import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Numbered eyebrow, oversized title and an optional single supporting line. */
export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  lead,
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      <Reveal>
        <p className={cn("t-eyebrow flex items-center gap-3", dark ? "text-mist-3" : "text-ink-3")}>
          <span className={dark ? "text-iris-300" : "text-iris-600"}>{index}</span>
          <span aria-hidden className={cn("h-px w-10", dark ? "bg-white/20" : "bg-ink/20")} />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className={cn(
            "t-display mt-6 text-[clamp(2.1rem,4vw,4rem)]",
            dark ? "text-mist" : "text-ink",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={0.16}>
          <p className={cn("t-lead mt-6 max-w-[40rem]", dark ? "text-mist-2" : "text-ink-2")}>{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
