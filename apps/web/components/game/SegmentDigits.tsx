"use client";

import { cn } from "@/lib/utils";

/**
 * SegmentDigits — three-digit display rendered with a "share tech mono" font
 * and gold glow to evoke a classic LED scoreboard. Pads with leading zeros
 * (rendered as ghosted shadow digits behind the live value, like real
 * seven-segment displays).
 */
export function SegmentDigits({
  value,
  digits = 3,
  size = "lg",
  className
}: {
  value: number | string;
  digits?: number;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const safe = String(value ?? 0);
  const padded = safe.padStart(digits, "0").slice(-digits);
  const ghost = "8".repeat(digits);
  const sizes = {
    sm: "text-3xl",
    md: "text-5xl",
    lg: "text-7xl",
    xl: "text-[8rem] leading-none"
  } as const;

  return (
    <div className={cn("relative inline-flex font-display", sizes[size], className)}>
      <span className="segment opacity-10 select-none" aria-hidden>
        {ghost}
      </span>
      <span className="segment absolute inset-0">{padded}</span>
    </div>
  );
}
