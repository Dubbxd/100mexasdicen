import Image from "next/image";
import type { SanitizedGameState } from "@/types/game";
import { GameBoard } from "./GameBoard";
import { StrikeBoard } from "./StrikeBoard";
import { SegmentDigits } from "./SegmentDigits";
import { MarqueeLights } from "../layout/MarqueeLights";

/**
 * PublicDisplayLayout — 16:9 stage layout for the public screen. Side score
 * cabinets, central question/board, strikes ribbon at the bottom, with marquee
 * bulbs framing the whole stage. Original art direction inspired by classic
 * theatre/game-show genre.
 */
export function PublicDisplayLayout({ state }: { state: SanitizedGameState | null }) {
  const fallbackTeams = [
    { id: "a", name: "Equipo Sol", score: 0, color: "#FACC15", sortOrder: 1, isActive: true },
    { id: "b", name: "Equipo Luna", score: 0, color: "#22C55E", sortOrder: 2, isActive: true }
  ];
  const teams = state?.teams?.length ? state.teams : fallbackTeams;
  const teamA = teams[0];
  const teamB = teams[1] ?? teams[0];

  // Suma de puntos de las respuestas reveladas en la ronda activa, con multiplicador.
  const round = state?.currentRound ?? null;
  const roundPoints =
    round?.question?.answers
      ?.filter((a) => a.isRevealed)
      .reduce((sum, a) => sum + (a.points ?? 0), 0) ?? 0;
  const totalRound = roundPoints * (round?.multiplier ?? 1);
  const strikesA = round?.teamStrikes?.[teamA.id] ?? 0;
  const strikesB = round?.teamStrikes?.[teamB.id] ?? 0;

  return (
    <div className="relative mx-auto flex h-[100dvh] w-full max-w-[1600px] flex-col">
      {/* Outer marquee frame */}
      <div className="pointer-events-none absolute inset-x-4 -top-1 hidden sm:block">
        <MarqueeLights count={40} />
      </div>
      <div className="pointer-events-none absolute inset-x-4 -bottom-1 hidden sm:block">
        <MarqueeLights count={40} />
      </div>

      <div className="grid h-full min-h-0 grid-cols-1 grid-rows-[auto_auto_1fr_auto] gap-2 rounded-md border-2 border-stage-gold/60 bg-gradient-to-b from-stage-curtainDark/80 to-stage-ink/90 p-2 shadow-[0_0_24px_rgba(0,0,0,0.6)] sm:gap-3 sm:p-4 md:grid-cols-[clamp(140px,16vw,240px)_1fr_clamp(140px,16vw,240px)] md:grid-rows-[auto_1fr_auto]">
        {/* Header: logo centrado + sala a la derecha */}
        <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 md:col-span-3">
          <div />
          <Image
            src="/logo.png"
            alt="100 Mexas Dicen"
            width={520}
            height={220}
            priority
            className="h-auto w-[clamp(140px,22vw,360px)] drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
          />
          <div className="flex justify-end">
            <div className="flex items-center gap-2 rounded-sm border-2 border-stage-gold/70 bg-stage-ink px-2 py-1 shadow-digit sm:px-3 sm:py-2">
              <span className="hidden font-display text-[10px] uppercase tracking-widest text-stage-gold/80 sm:inline sm:text-xs">Sala</span>
              <span className="font-segment text-lg text-stage-gold text-glow-gold sm:text-2xl md:text-3xl">{state?.code ?? "------"}</span>
            </div>
          </div>
        </header>

        {/* Bote arriba (visible en mobile como banda completa) */}
        <div className="md:hidden">
          <div className="mx-auto flex w-fit items-center gap-3 rounded-md border-2 border-stage-gold/70 bg-stage-ink/80 px-4 py-1.5 shadow-[0_0_18px_rgba(242,168,43,0.45)]">
            <span className="font-display text-[10px] uppercase tracking-[0.3em] text-stage-gold/80">Bote</span>
            <div className="rounded-sm border border-stage-gold/70 bg-stage-ink px-2 py-0.5 shadow-digit">
              <SegmentDigits value={totalRound} digits={3} size="sm" />
            </div>
          </div>
        </div>

        {/* Equipo izquierdo */}
        <aside className="flex min-h-0 flex-row items-center justify-around gap-2 rounded-md border-2 border-stage-gold/60 bg-gradient-to-b from-stage-curtain/80 to-stage-curtainDark p-2 sm:p-3 md:flex-col md:justify-center md:gap-3">
          <p className="font-display text-xs uppercase tracking-widest text-stage-gold text-glow-gold sm:text-sm md:text-base lg:text-lg">{teamA.name}</p>
          <div className="rounded-sm border-2 border-stage-gold/70 bg-stage-ink px-2 py-1 shadow-digit sm:px-3 sm:py-2">
            <SegmentDigits value={teamA.score} digits={3} size="md" />
          </div>
          <StrikeBoard strikes={strikesA} />
        </aside>

        {/* Center board: bote (desktop) + tablero */}
        <section className="flex min-h-0 min-w-0 flex-col gap-2 sm:gap-3">
          <div className="hidden md:flex md:items-center md:justify-center">
            <div className="flex items-center gap-3 rounded-md border-2 border-stage-gold/70 bg-stage-ink/80 px-5 py-2 shadow-[0_0_24px_rgba(242,168,43,0.45)]">
              <span className="font-display text-xs uppercase tracking-[0.4em] text-stage-gold/80 lg:text-sm">Bote de la ronda</span>
              <div className="rounded-sm border-2 border-stage-gold/70 bg-stage-ink px-3 py-1 shadow-digit">
                <SegmentDigits value={totalRound} digits={3} size="md" />
              </div>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            <GameBoard round={state?.currentRound ?? null} />
          </div>
        </section>

        {/* Equipo derecho */}
        <aside className="flex min-h-0 flex-row items-center justify-around gap-2 rounded-md border-2 border-stage-gold/60 bg-gradient-to-b from-stage-curtain/80 to-stage-curtainDark p-2 sm:p-3 md:flex-col md:justify-center md:gap-3">
          <p className="font-display text-xs uppercase tracking-widest text-stage-gold text-glow-gold sm:text-sm md:text-base lg:text-lg">{teamB.name}</p>
          <div className="rounded-sm border-2 border-stage-gold/70 bg-stage-ink px-2 py-1 shadow-digit sm:px-3 sm:py-2">
            <SegmentDigits value={teamB.score} digits={3} size="md" />
          </div>
          <StrikeBoard strikes={strikesB} />
        </aside>

        {/* Footer reservado (sin strikes globales) */}
        <footer className="hidden md:col-span-3 md:block" />
      </div>
    </div>
  );
}
