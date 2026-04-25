import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "min-h-12 w-full rounded-sm border-2 border-stage-gold/60 bg-stage-ink/70 px-3 font-display uppercase tracking-widest text-stage-gold text-glow-gold outline-none transition placeholder:text-stage-gold/40 focus:border-stage-gold focus:shadow-glow",
        className
      )}
      {...props}
    />
  );
}
