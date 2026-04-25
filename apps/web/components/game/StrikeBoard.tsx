import { cn } from "@/lib/utils";

/**
 * StrikeBoard — up to N slots; only renders the active strikes (animated red X).
 * Empty slots are not shown so it stays compact when there are no strikes.
 */
export function StrikeBoard({
  strikes,
  max = 3,
  large = false
}: {
  strikes: number;
  max?: number;
  large?: boolean;
}) {
  if (strikes <= 0) return null;
  const count = Math.min(strikes, max);
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      {Array.from({ length: count }).map((_, index) => (
        <span
          key={index}
          aria-label={`Strike ${index + 1}`}
          className={cn(
            "font-display leading-none text-stage-strike drop-shadow-[0_0_10px_rgba(225,29,46,0.85)] animate-stamp-in",
            large ? "text-5xl sm:text-6xl" : "text-2xl sm:text-3xl"
          )}
        >
          ✕
        </span>
      ))}
    </div>
  );
}
