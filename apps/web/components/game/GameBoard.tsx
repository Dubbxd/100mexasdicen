import type { RoundState } from "@/types/game";
import { cn } from "@/lib/utils";
import { AnswerTile } from "./AnswerTile";

/**
 * GameBoard — central play surface. A gold-framed "marquee header" with the
 * round/multiplier and question, then the deep-blue board with two columns of
 * answer plaques.
 */
export function GameBoard({ round, large = false }: { round: RoundState | null; large?: boolean }) {
  if (!round?.question) {
    return (
      <section className="board-surface relative grid h-full place-items-center rounded-md p-4 text-center sm:p-6">
        <div>
          <p className="font-display text-lg uppercase tracking-widest text-stage-gold/80 text-glow-gold sm:text-2xl">
            Esperando ronda
          </p>
          <p className="mt-2 text-xs uppercase tracking-widest text-stage-white/60 sm:text-sm">
            El conductor preparará la siguiente pregunta
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex h-full min-h-0 flex-col gap-2 sm:gap-3">
      {/* Question marquee */}
      <div className="relative shrink-0 rounded-md border-2 border-stage-gold/70 bg-gradient-to-b from-stage-curtain to-stage-curtainDark px-3 py-2 text-center shadow-[0_0_18px_rgba(242,168,43,0.35)] sm:px-6 sm:py-3">
        <p className="font-display text-[10px] uppercase tracking-[0.4em] text-stage-gold text-glow-gold sm:text-xs">
          Ronda {round.roundNumber} · Multiplicador x{round.multiplier}
        </p>
        <h2
          className={cn(
            "mt-1 font-display uppercase text-stage-white text-glow-gold",
            large ? "text-lg sm:text-2xl md:text-3xl lg:text-4xl" : "text-base sm:text-xl md:text-2xl"
          )}
        >
          {round.question.text}
        </h2>
      </div>

      {/* Board */}
      <div className="board-surface min-h-0 flex-1 overflow-auto rounded-md p-2 sm:p-3">
        <div className="grid h-full content-stretch gap-1.5 sm:gap-2">
          {round.question.answers.map((answer) => (
            <AnswerTile key={answer.id} answer={answer} large={large} />
          ))}
        </div>
      </div>
    </section>
  );
}
