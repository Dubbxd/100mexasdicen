import { cn } from "@/lib/utils";

/**
 * MarqueeLights — original decorative row/arc of bulbs inspired by classic
 * theatre marquees. Not a copy of any specific TV show set.
 */
export function MarqueeLights({
  count = 24,
  className,
  variant = "row"
}: {
  count?: number;
  className?: string;
  variant?: "row" | "arc";
}) {
  const bulbs = Array.from({ length: count });
  return (
    <div
      className={cn(
        variant === "row" ? "flex items-center justify-between gap-2" : "relative flex items-end justify-between gap-2",
        className
      )}
      aria-hidden
    >
      {bulbs.map((_, index) => (
        <span
          key={index}
          className="bulb"
          style={{
            animation: "bulb-chase 1.4s ease-in-out infinite",
            animationDelay: `${(index % 6) * 0.18}s`
          }}
        />
      ))}
    </div>
  );
}

export function MarqueeFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="pointer-events-none absolute -top-2 left-3 right-3">
        <MarqueeLights count={28} />
      </div>
      <div className="pointer-events-none absolute -bottom-2 left-3 right-3">
        <MarqueeLights count={28} />
      </div>
      <div className="pointer-events-none absolute -left-2 top-3 bottom-3 flex flex-col items-center justify-between gap-2">
        {Array.from({ length: 10 }).map((_, index) => (
          <span
            key={index}
            className="bulb"
            style={{ animation: "bulb-chase 1.4s ease-in-out infinite", animationDelay: `${(index % 5) * 0.22}s` }}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute -right-2 top-3 bottom-3 flex flex-col items-center justify-between gap-2">
        {Array.from({ length: 10 }).map((_, index) => (
          <span
            key={index}
            className="bulb"
            style={{ animation: "bulb-chase 1.4s ease-in-out infinite", animationDelay: `${(index % 5) * 0.22 + 0.5}s` }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
