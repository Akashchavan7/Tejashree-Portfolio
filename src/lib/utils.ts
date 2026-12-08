export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Shared easing: a long, soft settle. */
export const EASE = [0.16, 1, 0.3, 1] as const;
