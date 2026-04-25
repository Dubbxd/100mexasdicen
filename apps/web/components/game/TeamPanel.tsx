import type { TeamState } from "@/types/game";
import { cn } from "@/lib/utils";
import { SegmentDigits } from "./SegmentDigits";
import { StrikeBoard } from "./StrikeBoard";

export function TeamPanel({ team, active, strikes = 0 }: { team: TeamState; active?: boolean; strikes?: number }) {
  return (
    <section
      className={cn(
        "rounded-md border-4 bg-gradient-to-b from-stage-curtainDark to-black p-4 shadow-frame transition",
        active ? "border-stage-gold ring-2 ring-stage-gold/60" : "border-stage-goldDark/70"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-lg uppercase text-stage-gold text-glow-gold">{team.name}</h3>
        <div className="rounded-sm border-2 border-stage-goldDark bg-black px-2 py-0.5 shadow-digit">
          <SegmentDigits value={team.score} digits={3} size="sm" />
        </div>
      </div>
      {strikes > 0 && (
        <div className="mt-2 flex justify-end">
          <StrikeBoard strikes={strikes} />
        </div>
      )}
      <div className="mt-3 space-y-2">
        {team.players?.length ? (
          team.players.map((player) => (
            <div
              key={player.id}
              className="flex items-center justify-between rounded-sm border border-stage-goldDark/40 bg-black/40 px-3 py-2 text-sm"
            >
              <span className="font-sans uppercase tracking-wide text-stage-white">{player.name}</span>
              <span className={player.isConnected ? "text-stage-green" : "text-stage-strike"}>
                {player.isConnected ? "● online" : "○ offline"}
              </span>
            </div>
          ))
        ) : (
          <p className="text-sm uppercase tracking-widest text-stage-white/60">Sin jugadores</p>
        )}
      </div>
    </section>
  );
}
