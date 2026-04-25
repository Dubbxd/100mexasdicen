import type { TeamState } from "@/types/game";
import { SegmentDigits } from "./SegmentDigits";

/**
 * ScoreBoard — twin team scoreboards with gold-framed cabinets and LED-style
 * digits, evoking a classic game-show podium readout.
 */
export function ScoreBoard({ teams }: { teams: TeamState[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {teams.map((team) => (
        <div
          key={team.id}
          className="rounded-md border-4 border-stage-goldDark bg-gradient-to-b from-stage-curtainDark to-black p-4 shadow-frame"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-display text-lg uppercase text-stage-gold text-glow-gold">{team.name}</p>
              <p className="text-xs uppercase tracking-widest text-stage-white/60">
                {team.players?.length ?? 0} jugadores
              </p>
            </div>
            <div className="rounded-sm border-2 border-stage-goldDark bg-black px-3 py-1 shadow-digit">
              <SegmentDigits value={team.score} digits={3} size="md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
