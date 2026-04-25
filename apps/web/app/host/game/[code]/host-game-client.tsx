"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Copy, ExternalLink, Eye, Play } from "lucide-react";
import { getSocket } from "@/lib/socket";
import { api, type QuestionBankDetail } from "@/lib/api";
import type { SanitizedGameState } from "@/types/game";
import { useAuthStore } from "@/stores/authStore";
import { GameBoard } from "@/components/game/GameBoard";
import { HostControls } from "@/components/game/HostControls";
import { LobbyPlayersList } from "@/components/game/LobbyPlayersList";
import { StrikeBoard } from "@/components/game/StrikeBoard";
import { TeamPanel } from "@/components/game/TeamPanel";
import { GameShell } from "@/components/layout/GameShell";
import { BackButton, HostLogoutButton } from "@/components/layout/HeaderNav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const STATUS_LABEL: Record<string, string> = {
  waiting_room: "Sala de espera",
  in_progress: "En juego",
  paused: "En pausa",
  fast_money: "Fast Money",
  finished: "Terminado"
};

const EVENT_LABEL: Record<string, string> = {
  game_created: "Partida creada",
  game_started: "Partida iniciada",
  game_paused: "Partida en pausa",
  game_resumed: "Partida reanudada",
  game_finished: "Partida terminada",
  round_started: "Ronda iniciada",
  round_completed: "Ronda completada",
  answer_revealed: "Respuesta revelada",
  answer_submitted: "Respuesta recibida",
  strike_added: "Strike",
  steal_started: "Inicio de robo",
  steal_resolved: "Robo resuelto",
  player_joined: "Jugador unido",
  player_left: "Jugador salió",
  team_selected: "Equipo seleccionado",
  buzzer_pressed: "Buzzer presionado",
  fast_money_started: "Fast Money inicio",
  fast_money_answer_submitted: "Respuesta Fast Money",
  fast_money_completed: "Fast Money completado"
};

function labelStatus(s?: string) {
  if (!s) return "Conectando…";
  return STATUS_LABEL[s] ?? s.replace(/_/g, " ");
}
function labelEvent(t: string) {
  return EVENT_LABEL[t] ?? t.replace(/_/g, " ");
}

type SubmittedAnswer = {
  id: string;
  playerId?: string;
  rawAnswer: string;
  questionAnswerId?: string | null;
  pointsAwarded?: number | null;
  isCorrect?: boolean | null;
};

export function HostGameClient({ code }: { code: string }) {
  const [state, setState] = useState<SanitizedGameState | null>(null);
  const [bank, setBank] = useState<QuestionBankDetail | null>(null);
  const [selectedQuestionId, setSelectedQuestionId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pendingAnswer, setPendingAnswer] = useState<SubmittedAnswer | null>(null);

  const token = useAuthStore((s) => s.token);
  const socket = useMemo(() => getSocket({ token }), [token]);
  const currentRound = state?.currentRound ?? null;
  const activeTeamId = state?.activeTeamId ?? currentRound?.controlTeamId ?? state?.teams[0]?.id;
  const isPaused = state?.status === "paused";

  useEffect(() => {
    function onState(nextState: SanitizedGameState) {
      setState(nextState);
    }

    function onError(payload: { message?: string }) {
      setError(payload.message ?? "Error de socket");
    }

    function onAnswerSubmitted(payload: SubmittedAnswer) {
      setPendingAnswer(payload);
    }

    function onConnect() {
      socket.emit("host:join", { gameCode: code });
    }

    socket.on("connect", onConnect);
    socket.on("game:state_updated", onState);
    socket.on("answer:submitted", onAnswerSubmitted);
    socket.on("error", onError);
    if (!socket.connected) socket.connect();
    else onConnect();

    api
      .getGame(code)
      .then((game) => api.getBank(game.questionBankId))
      .then((questionBank) => {
        setBank(questionBank);
        setSelectedQuestionId(
          questionBank.questions.find((question) => question.isActive)?.id ?? questionBank.questions[0]?.id ?? ""
        );
      })
      .catch((err) => setError(err instanceof Error ? err.message : "No se pudo cargar la partida"));

    return () => {
      socket.off("connect", onConnect);
      socket.off("game:state_updated", onState);
      socket.off("answer:submitted", onAnswerSubmitted);
      socket.off("error", onError);
    };
  }, [code, socket]);

  function startRound() {
    if (!selectedQuestionId) return;
    socket.emit("host:start_round", { gameCode: code, questionId: selectedQuestionId, multiplier: 1 });
  }

  function revealAnswer(answerId: string) {
    if (!currentRound) return;
    socket.emit("host:reveal_answer", { gameCode: code, roundId: currentRound.id, answerId });
    setPendingAnswer(null);
  }

  function addStrike() {
    if (!currentRound || !activeTeamId) return;
    socket.emit("host:add_strike", { gameCode: code, roundId: currentRound.id, teamId: activeTeamId });
    setPendingAnswer(null);
  }

  function startSteal() {
    if (!currentRound) return;
    socket.emit("host:start_steal", { gameCode: code, roundId: currentRound.id });
  }

  function resolveSteal(isCorrect: boolean, answerId?: string) {
    if (!currentRound) return;
    const stealTeamId = currentRound.stealTeamId ?? state?.teams.find((t) => t.id !== currentRound.controlTeamId)?.id;
    if (!stealTeamId) return;
    socket.emit("host:resolve_steal", {
      gameCode: code,
      roundId: currentRound.id,
      teamId: stealTeamId,
      answerId,
      isCorrect
    });
  }

  return (
    <GameShell
      title={`Sala ${code}`}
      actions={
        <>
          <BackButton href="/host/dashboard" label="Dashboard" />
          <HostLogoutButton />
        </>
      }
    >
      <div className="grid gap-4 xl:grid-cols-[320px_1fr_320px]">
        <section className="space-y-4">
          <Card>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-widest text-stage-gold">Sala</p>
                <p className="font-display text-3xl font-black text-stage-white text-glow-gold">{code}</p>
                <p className="text-xs uppercase tracking-wider text-stage-white/60">{labelStatus(state?.status)}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button
                  variant="secondary"
                  aria-label="Copiar enlace"
                  onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/play/${code}`)}
                >
                  <Copy className="size-4" />
                </Button>
                <Link href={`/display/${code}`} target="_blank">
                  <Button variant="secondary" aria-label="Abrir display">
                    <ExternalLink className="size-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
          {state?.teams.map((team) => (
            <TeamPanel
              key={team.id}
              team={team}
              active={team.id === activeTeamId}
              strikes={currentRound?.teamStrikes?.[team.id] ?? 0}
            />
          ))}
        </section>

        <section className="space-y-4">
          <GameBoard round={currentRound} />

          <Card>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-display text-lg uppercase tracking-widest text-stage-gold text-glow-gold">Pregunta</h2>
              <Button variant="secondary" onClick={() => socket.emit("host:start_game", { gameCode: code })} className="px-3 text-xs">
                <Play className="size-4" />
                Activar sala
              </Button>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <select
                  className="min-h-12 w-full appearance-none rounded-sm border-2 border-stage-goldDark/60 bg-black/60 px-3 pr-10 font-sans text-sm text-stage-white outline-none focus:border-stage-gold"
                  value={selectedQuestionId}
                  onChange={(event) => setSelectedQuestionId(event.target.value)}
                >
                  {bank?.questions.map((question) => (
                    <option key={question.id} value={question.id} className="bg-stage-curtainDark">
                      {question.questionText}
                    </option>
                  ))}
                </select>
                <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stage-gold">▾</span>
              </div>
              <Button onClick={startRound} disabled={!selectedQuestionId} className="sm:w-auto sm:px-6">
                Iniciar ronda
              </Button>
            </div>
            {error && <p className="mt-3 rounded-sm border border-stage-strike/60 bg-stage-strike/10 p-3 text-sm text-red-100">{error}</p>}
          </Card>

          {pendingAnswer && (
            <Card className="border-stage-gold/60">
              <h2 className="mb-2 font-display text-lg uppercase tracking-widest text-stage-gold text-glow-gold">Respuesta recibida</h2>
              <p className="mb-3 text-lg">
                <span className="font-mono text-stage-gold">{pendingAnswer.rawAnswer}</span>
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  onClick={() => pendingAnswer.questionAnswerId && revealAnswer(pendingAnswer.questionAnswerId)}
                  disabled={!pendingAnswer.questionAnswerId}
                >
                  Aceptar
                </Button>
                <Button variant="danger" onClick={addStrike}>
                  Rechazar
                </Button>
                <Button variant="ghost" className="col-span-2" onClick={() => setPendingAnswer(null)}>
                  Descartar
                </Button>
              </div>
            </Card>
          )}

          <Card>
            <h2 className="mb-3 font-display text-lg uppercase tracking-widest text-stage-gold text-glow-gold">Tablero de respuestas</h2>
            <div className="space-y-2">
              {currentRound?.question?.answers.map((answer) => (
                <div key={answer.id} className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-2 rounded-sm border border-stage-goldDark/40 bg-black/40 p-2">
                  <span className="truncate font-bold text-stage-white">{answer.text}</span>
                  <span className="min-w-[3ch] text-right font-display text-stage-gold">{answer.points}</span>
                  <Button variant="secondary" disabled={answer.isRevealed} onClick={() => revealAnswer(answer.id)} className="px-3">
                    <Eye className="size-4" />
                  </Button>
                  {currentRound.status === "steal_attempt" && (
                    <Button onClick={() => resolveSteal(true, answer.id)} disabled={answer.isRevealed} className="px-3 text-xs">
                      Robo OK
                    </Button>
                  )}
                </div>
              )) ?? <p className="text-sm uppercase tracking-wider text-stage-white/50">Inicia una ronda para ver respuestas.</p>}
            </div>
            {currentRound?.status === "steal_attempt" && (
              <div className="mt-3">
                <Button variant="danger" onClick={() => resolveSteal(false)} className="w-full">
                  Robo fallido
                </Button>
              </div>
            )}
          </Card>
        </section>

        <section className="space-y-4">
          <Card>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-display text-lg uppercase tracking-widest text-stage-gold text-glow-gold">Strikes</h2>
              <StrikeBoard strikes={currentRound?.strikes ?? 0} />
            </div>
            <div className="space-y-3 border-t border-stage-goldDark/30 pt-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-stage-white/50">Control de partida</p>
              <HostControls
                disabled={!currentRound}
                paused={isPaused}
                onStart={startRound}
                onPause={() => socket.emit("host:pause_game", { gameCode: code })}
                onResume={() => socket.emit("host:resume_game", { gameCode: code })}
                onStrike={addStrike}
                onComplete={() => currentRound && socket.emit("host:complete_round", { gameCode: code, roundId: currentRound.id })}
                onFinish={() => {
                  if (confirm("¿Terminar la partida?")) socket.emit("host:finish_game", { gameCode: code });
                }}
              />
              {currentRound && currentRound.status !== "steal_attempt" && (
                <Button variant="secondary" className="w-full text-xs" onClick={startSteal}>
                  Iniciar robo
                </Button>
              )}
            </div>
          </Card>
          <Card>
            <h2 className="mb-3 font-display text-lg uppercase tracking-widest text-stage-gold text-glow-gold">Lobby</h2>
            <LobbyPlayersList players={state?.players ?? []} />
          </Card>
          <Card>
            <h2 className="mb-3 font-display text-lg uppercase tracking-widest text-stage-gold text-glow-gold">Eventos</h2>
            <ul className="space-y-1 text-sm text-stage-white/70">
              {state?.events?.slice(0, 8).map((event) => (
                <li key={event.id} className="flex items-center gap-2">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-stage-gold" />
                  <span>{labelEvent(event.type)}</span>
                </li>
              )) ?? <li>Esperando eventos…</li>}
            </ul>
          </Card>
        </section>
      </div>
    </GameShell>
  );
}
