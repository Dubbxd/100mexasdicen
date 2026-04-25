import { SegmentDigits } from "./SegmentDigits";

export function FastMoneyBoard({ total = 0, target = 200 }: { total?: number; target?: number }) {
  const pct = Math.min(100, (total / target) * 100);
  return (
    <section className="rounded-md border-4 border-stage-goldDark bg-gradient-to-b from-stage-curtainDark to-black p-5 shadow-frame">
      <p className="font-display text-xs uppercase tracking-[0.4em] text-stage-gold text-glow-gold">Ronda rápida</p>
      <div className="mt-2 flex items-end justify-between gap-4">
        <div className="rounded-sm border-2 border-stage-goldDark bg-black px-4 py-2 shadow-digit">
          <SegmentDigits value={total} digits={3} size="lg" />
        </div>
        <div className="text-right">
          <p className="font-display text-xs uppercase tracking-widest text-stage-white/60">Meta</p>
          <p className="font-segment text-3xl text-stage-gold text-glow-gold">{target}</p>
        </div>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full border border-stage-goldDark bg-black/70">
        <div
          className="h-full bg-gradient-to-r from-stage-gold via-stage-goldGlow to-stage-gold bg-[length:200%_100%] animate-shimmer"
          style={{ width: `${pct}%` }}
        />
      </div>
    </section>
  );
}
