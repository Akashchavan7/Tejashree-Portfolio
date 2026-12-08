import { cn } from "@/lib/utils";

/** A mouse outline with a rolling wheel, linking to the first section. */
export function ScrollCue({ href, className }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-4 text-mist-2 transition-colors duration-300 hover:text-mist",
        className,
      )}
    >
      <span
        aria-hidden
        className="relative block h-10 w-6 rounded-full border-[1.5px] border-current opacity-80"
      >
        <span
          className="absolute left-1/2 top-2 -ml-[1.5px] block h-2 w-[3px] rounded-full bg-current"
          style={{ animation: "wheel-roll 1.9s cubic-bezier(0.16,1,0.3,1) infinite" }}
        />
      </span>
      <span className="text-[0.85rem] font-medium tracking-wide">Scroll to explore</span>
    </a>
  );
}
