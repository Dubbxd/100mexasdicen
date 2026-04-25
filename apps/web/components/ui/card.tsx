import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-md border-2 border-stage-gold/70 bg-gradient-to-b from-stage-curtainDark/95 to-stage-ink/95 p-5 text-stage-white shadow-[0_18px_40px_rgba(0,0,0,0.55),0_0_0_1px_rgba(242,168,43,0.15)] backdrop-blur",
        className
      )}
      {...props}
    />
  );
}
