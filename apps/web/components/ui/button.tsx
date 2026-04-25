import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border-2 px-5 py-2 font-display text-sm uppercase tracking-widest transition-all duration-150 active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-45",
        variant === "primary" &&
          "border-stage-gold bg-gradient-to-b from-stage-gold to-[#C98A0E] text-stage-ink shadow-glow hover:brightness-110",
        variant === "secondary" &&
          "border-stage-gold/60 bg-gradient-to-b from-stage-curtain to-stage-curtainDark text-stage-gold text-glow-gold hover:from-stage-curtainLight",
        variant === "danger" &&
          "border-stage-magentaDark bg-gradient-to-b from-stage-magenta to-stage-magentaDark text-stage-white shadow-[0_0_18px_rgba(230,59,30,0.55)] hover:brightness-110",
        variant === "ghost" && "border-transparent text-stage-white hover:bg-white/10",
        className
      )}
      {...props}
    />
  );
}
