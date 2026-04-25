"use client";

import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * BuzzerButton — large physical-feel circular buzzer with gold ring and
 * pulsing halo when armed.
 */
export function BuzzerButton({ disabled, onBuzz }: { disabled?: boolean; onBuzz?: () => void }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        navigator.vibrate?.(40);
        onBuzz?.();
      }}
      className={cn(
        "group relative mx-auto flex h-52 w-52 items-center justify-center rounded-full transition active:translate-y-1 disabled:cursor-not-allowed sm:h-64 sm:w-64",
        "bg-gradient-to-b from-stage-curtain to-stage-curtainDark",
        "border-[10px] border-stage-goldDark",
        "shadow-[inset_0_-14px_24px_rgba(0,0,0,0.55),inset_0_14px_24px_rgba(255,255,255,0.08),0_18px_36px_rgba(0,0,0,0.65)]",
        !disabled && "animate-pulse-gold",
        disabled && "opacity-50 grayscale"
      )}
    >
      <span
        className="pointer-events-none absolute inset-3 rounded-full border-2 border-stage-gold/40"
        aria-hidden
      />
      <span className="flex flex-col items-center gap-2 font-display text-stage-white text-glow-gold">
        <Zap className="size-12 text-stage-gold" />
        <span className="text-3xl tracking-widest">BUZZER</span>
      </span>
    </button>
  );
}
