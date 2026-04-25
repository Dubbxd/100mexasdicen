import type { AnswerState } from "@/types/game";
import { cn } from "@/lib/utils";

/**
 * AnswerTile — single-row entry of the answers list.
 *  Hidden:  [N] · · · · · · · · · · · ·
 *  Reveal:  [N] RESPUESTA  (typewriter)  [PTS]
 */
export function AnswerTile({ answer, large = false }: { answer: AnswerState; large?: boolean }) {
  void large;
  const revealed = answer.isRevealed;
  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 items-center gap-2 rounded-md border-2 px-2 transition-colors duration-300 sm:gap-3 sm:px-3",
        revealed
          ? "border-stage-gold bg-gradient-to-b from-stage-board to-stage-boardDeep shadow-[0_0_12px_rgba(242,168,43,0.4)]"
          : "border-stage-gold/40 bg-stage-curtainDark/70"
      )}
    >
      <span
        className={cn(
          "flex aspect-square shrink-0 items-center justify-center rounded-sm font-display",
          revealed ? "bg-stage-gold text-stage-ink" : "bg-stage-ink text-stage-gold text-glow-gold",
          "h-7 w-7 text-sm sm:h-9 sm:w-9 sm:text-lg md:h-10 md:w-10 md:text-xl"
        )}
      >
        {answer.position}
      </span>

      <div className="min-w-0 flex-1 overflow-hidden">
        {revealed ? (
          <span
            key={answer.id}
            className="typewriter font-display uppercase tracking-wide text-stage-white text-glow-gold text-sm sm:text-lg md:text-xl lg:text-2xl"
          >
            {answer.text}
          </span>
        ) : (
          <span
            aria-hidden
            className="block truncate font-display tracking-[0.4em] text-stage-gold/40 text-sm sm:text-base md:text-lg"
          >
            ··············································
          </span>
        )}
      </div>

      <span
        className={cn(
          "shrink-0 rounded-sm border-2 px-2 py-0.5 font-segment transition-colors sm:px-3 sm:py-1",
          revealed
            ? "border-stage-gold bg-stage-ink text-stage-digit shadow-digit"
            : "border-stage-gold/30 bg-stage-ink/60 text-stage-gold/30",
          "text-sm sm:text-lg md:text-xl"
        )}
      >
        {revealed ? answer.points : "—"}
      </span>
    </div>
  );
}
