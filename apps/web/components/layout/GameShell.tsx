import { cn } from "@/lib/utils";
import { MarqueeLights } from "./MarqueeLights";

export function GameShell({
  children,
  className,
  title = "100 mexas dicen",
  subtitle,
  actions
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <main className={cn("relative min-h-screen overflow-hidden", className)}>
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 stage-grid" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-stage-curtainDark/70 via-stage-blue/20 to-transparent" aria-hidden />

      <header className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="relative rounded-md border-2 border-stage-goldDark bg-stage-curtainDark/70 px-4 py-2 shadow-glow">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-stage-gold">en vivo</p>
            <h1 className="font-display text-xl text-stage-white text-glow-gold sm:text-2xl">{title}</h1>
            {subtitle && <p className="text-xs text-stage-white/70">{subtitle}</p>}
          </div>
        </div>
        <div className="hidden flex-1 px-6 sm:block">
          <MarqueeLights count={20} />
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </header>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-10">{children}</div>
    </main>
  );
}
