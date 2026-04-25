"use client";

import { useEffect, useMemo, useState } from "react";
import { AnswerInput } from "./player-components";
import { getSocket } from "@/lib/socket";
import { api, type GameTeamSummary } from "@/lib/api";
import type { SanitizedGameState, TeamState } from "@/types/game";
import { usePlayerStore } from "@/stores/playerStore";
import { BuzzerButton } from "@/components/game/BuzzerButton";
import { JoinGameForm, type JoinGameTeam } from "@/components/game/JoinGameForm";
import { ScoreBoard } from "@/components/game/ScoreBoard";
import { StrikeBoard } from "@/components/game/StrikeBoard";
import { GameShell } from "@/components/layout/GameShell";
import { LeaveRoomButton } from "@/components/layout/HeaderNav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
export function PlayerGameClient({ code }: { code: string }) {
  const socket = useMemo(() => getSocket(), []);
  const playerId = usePlayerStore((state) => state.playerId);
  const playerName = usePlayerStore((state) => state.playerName);
  const storedTeamId = usePlayerStore((state) => state.teamId);
  const setPlayer = usePlayerStore((state) => state.setPlayer);
  const [joined, setJoined] = useState(false);
  const [connected, setConnected] = useState(false);
  const [state, setState] = useState<SanitizedGameState | null>(null);
  const [lobbyTeams, setLobbyTeams] = useState<GameTeamSummary[] | null>(null);
  const [lobbyError, setLobbyError] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const currentPlayer = state?.players.find((player) => player.id === playerId);
  const currentRound = state?.currentRound ?? null;
  const isFastMoney = state?.status === "fast_money";
  const isFinished = state?.status === "finished";
  const canBuzz = Boolean(currentRound?.id && currentRound.status === "faceoff" && currentPlayer);
  const canAnswer = Boolean(
    currentRound?.id &&
      currentPlayer &&
      (currentRound.controlTeamId === currentPlayer.teamId || currentRound.stealTeamId === currentPlayer.teamId)
  );

  // Fetch teams for the lobby selector before the player joins.
  useEffect(() => {
    let cancelled = false;
    api
      .getGame(code)
      .then((game) => {
        if (cancelled) return;
        setLobbyTeams(game.teams ?? []);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLobbyError(err instanceof Error ? err.message : "No se pudo cargar la sala");
      });
    return () => {
      cancelled = true;
    };
  }, [code]);

  useEffect(() => {
    function onState(nextState: SanitizedGameState) {
      setState(nextState);
    }

    function onConnect() {
      setConnected(true);
      // Auto re-join with persisted playerId after a reconnect.
      if (playerId) {
        socket.emit(
          "player:join",
          {
            gameCode: code,
            name: playerName || "Jugador",
            playerId,
            teamId: storedTeamId ?? undefined
          },
          (player: { id: string; name: string; teamId?: string | null } | undefined) => {
            if (player) {
              setPlayer(player);
              setJoined(true);
            }
          }
        );
      }
    }

    function onDisconnect() {
      setConnected(false);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("game:state_updated", onState);
    socket.on("buzzer:winner", (payload: { playerId: string }) => {
      setMessage(payload.playerId === playerId ? "Ganaste el buzzer" : "Otro jugador gano el buzzer");
    });
    socket.on("answer:revealed", () => setMessage("Respuesta revelada"));

    if (!socket.connected) socket.connect();
    else onConnect();

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("game:state_updated", onState);
    };
  }, [code, playerId, playerName, storedTeamId, setPlayer, socket]);

  function join(payload: { name: string; teamId?: string }) {
    socket.emit(
      "player:join",
      {
        gameCode: code,
        name: payload.name,
        teamId: payload.teamId,
        playerId: playerId ?? undefined
      },
      (player: { id: string; name: string; teamId?: string | null }) => {
        setPlayer(player);
        setJoined(true);
        setMessage("Conectado a la sala");
      }
    );
  }

  function selectTeam(teamId: string) {
    if (!playerId) return;
    socket.emit("player:select_team", { gameCode: code, playerId, teamId });
  }

  function submitAnswer() {
    if (!currentRound || !playerId || !answer.trim()) return;
    socket.emit("player:submit_answer", {
      gameCode: code,
      roundId: currentRound.id,
      playerId,
      rawAnswer: answer.trim()
    });
    setAnswer("");
    setMessage("Respuesta enviada al conductor");
  }

  const joinTeams: JoinGameTeam[] = (lobbyTeams ?? [])
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((team) => ({
      id: team.id,
      name: team.name,
      color: team.color,
      playersCount: team.players?.length ?? 0
    }));

  return (
    <GameShell title={`Jugador · ${code}`} className="pb-safe" actions={joined ? <LeaveRoomButton /> : undefined}>
      <div className="mx-auto max-w-md space-y-4">
        <ConnectionPill connected={connected} />
        {!joined ? (
          <Card>
            <p className="text-xs font-bold uppercase tracking-wide text-stage-gold">Sala {code}</p>
            <h2 className="mb-4 mt-1 text-2xl font-black">Tu nombre y equipo</h2>
            {lobbyError && (
              <p className="mb-3 rounded-lg border border-stage-red bg-stage-red/10 p-3 text-sm text-red-100">
                {lobbyError}
              </p>
            )}
            {!lobbyTeams ? (
              <p className="text-sm text-slate-400">Cargando equipos...</p>
            ) : (
              <JoinGameForm
                code={code}
                teams={joinTeams}
                onJoin={({ name, teamId }) => join({ name, teamId })}
              />
            )}
          </Card>
        ) : isFinished ? (
          <Card className="text-center">
            <p className="mb-2 text-xs font-bold uppercase text-stage-gold">Fin del juego</p>
            <h2 className="mb-4 text-3xl font-black">Gracias por jugar</h2>
            <ScoreBoard teams={state?.teams ?? []} />
          </Card>
        ) : isFastMoney ? (
          <Card>
            <p className="text-xs font-bold uppercase text-stage-gold">Dinero Rapido</p>
            <h2 className="mb-3 text-2xl font-black">Modo final</h2>
            <p className="text-sm text-slate-400">
              El conductor está dirigiendo la ronda de Dinero Rápido. Espera tu turno o apoya con porras.
            </p>
          </Card>
        ) : (
          <>
            <ScoreBoard teams={state?.teams ?? []} />
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold uppercase text-stage-gold">Turno</p>
                  <h2 className="text-2xl font-black">
                    {canAnswer ? "Tu equipo responde" : canBuzz ? "Presiona para responder" : "Espera tu turno"}
                  </h2>
                  <p className="text-sm text-slate-400">{playerName}</p>
                </div>
                <StrikeBoard strikes={currentRound?.strikes ?? 0} />
              </div>
            </Card>
            <TeamSelector
              teams={state?.teams ?? []}
              playerTeamId={currentPlayer?.teamId ?? null}
              onSelect={selectTeam}
            />
            <BuzzerButton
              disabled={!canBuzz}
              onBuzz={() =>
                currentRound &&
                playerId &&
                socket.emit("player:buzzer_press", { gameCode: code, roundId: currentRound.id, playerId })
              }
            />
            <AnswerInput disabled={!canAnswer} value={answer} onChange={setAnswer} onSubmit={submitAnswer} />
            {message && <Card className="text-sm text-slate-200">{message}</Card>}
          </>
        )}
      </div>
    </GameShell>
  );
}

function ConnectionPill({ connected }: { connected: boolean }) {
  return (
    <div className="flex items-center justify-end gap-2 text-xs uppercase tracking-wide">
      <span
        className={`size-2 rounded-full ${connected ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-stage-red"}`}
        aria-hidden
      />
      <span className={connected ? "text-emerald-300" : "text-red-300"}>
        {connected ? "Conectado" : "Reconectando..."}
      </span>
    </div>
  );
}

function TeamSelector({
  teams,
  playerTeamId,
  onSelect
}: {
  teams: TeamState[];
  playerTeamId: string | null;
  onSelect: (teamId: string) => void;
}) {
  if (!teams.length) {
    return null;
  }

  // Same auto-balance rule as the join form: lock teams strictly larger than
  // the smallest one. The player's own team always stays available so they
  // are never forced out of it.
  const counts = teams.map((team) => team.players?.length ?? 0);
  const minCount = Math.min(...counts);

  return (
    <Card>
      <p className="mb-2 text-sm font-bold uppercase text-stage-gold">Equipo</p>
      <div className="grid grid-cols-2 gap-2">
        {teams.map((team) => {
          const count = team.players?.length ?? 0;
          const isMine = team.id === playerTeamId;
          const locked = !isMine && count > minCount;
          return (
            <Button
              key={team.id}
              variant={isMine ? "primary" : "secondary"}
              disabled={locked}
              title={locked ? "Equipo lleno, balanceando" : undefined}
              onClick={() => !locked && onSelect(team.id)}
            >
              {team.name} · {count}
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
