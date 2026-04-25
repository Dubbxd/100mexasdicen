import { SegmentDigits } from "./SegmentDigits";

export function TimerDisplay({ seconds }: { seconds: number }) {
  return (
    <div className="relative flex size-28 items-center justify-center rounded-full border-4 border-stage-gold bg-black shadow-glow">
      <div className="absolute inset-1 rounded-full border-2 border-stage-goldDark" aria-hidden />
      <SegmentDigits value={seconds} digits={2} size="md" />
    </div>
  );
}
