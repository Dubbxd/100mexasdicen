"use client";

import { useState } from "react";
import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type JoinGameTeam = {
  id: string;
  name: string;
  color?: string;
  playersCount?: number;
};

export function JoinGameForm({
  code,
  teams,
  onJoin
}: {
  code?: string;
  teams?: JoinGameTeam[];
  onJoin?: (value: { code: string; name: string; teamId?: string }) => void;
}) {
  const [roomCode, setRoomCode] = useState(code ?? "");
  const [name, setName] = useState("");
  const [teamId, setTeamId] = useState<string>("");

  const requireTeam = Array.isArray(teams) && teams.length > 0;

  // Auto-balance: lock teams whose roster is strictly larger than the smallest
  // team so new joiners always fill the lighter team first. With equal counts
  // every team stays open. The currently selected team is always allowed (so
  // you can keep your selection even after others join).
  const minPlayers = requireTeam
    ? Math.min(...teams!.map((team) => team.playersCount ?? 0))
    : 0;
  const isTeamLocked = (team: JoinGameTeam) =>
    requireTeam && (team.playersCount ?? 0) > minPlayers && team.id !== teamId;

  const canSubmit = roomCode.trim().length > 0 && name.trim().length > 0 && (!requireTeam || teamId.length > 0);

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        onJoin?.({
          code: roomCode.trim().toUpperCase(),
          name: name.trim(),
          teamId: teamId || undefined
        });
      }}
    >
      <Input
        placeholder="Codigo"
        value={roomCode}
        onChange={(event) => setRoomCode(event.target.value)}
        disabled={Boolean(code)}
      />
      <Input placeholder="Tu nombre" value={name} onChange={(event) => setName(event.target.value)} />

      {requireTeam && (
        <fieldset className="space-y-2">
          <legend className="text-xs font-bold uppercase tracking-wide text-stage-gold">Elige tu equipo</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {teams!.map((team) => {
              const isSelected = teamId === team.id;
              const locked = isTeamLocked(team);
              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => !locked && setTeamId(team.id)}
                  disabled={locked}
                  className={`group flex min-h-14 items-center justify-between gap-3 rounded-xl border-2 px-3 py-2 text-left transition-all ${
                    isSelected
                      ? "border-stage-gold bg-stage-gold/15 shadow-[0_0_18px_rgba(245,197,24,0.45)]"
                      : locked
                        ? "cursor-not-allowed border-white/10 bg-slate-950/40 opacity-50"
                        : "border-white/15 bg-slate-950/60 hover:border-stage-gold/60"
                  }`}
                  aria-pressed={isSelected}
                  title={locked ? "Equipo lleno, balanceando" : undefined}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className="size-5 rounded-full border-2 border-white/30"
                      style={{ backgroundColor: team.color ?? "#F5C518" }}
                      aria-hidden
                    />
                    <span className="font-display text-base">{team.name}</span>
                  </span>
                  <span className="flex items-center gap-2 text-xs uppercase">
                    {typeof team.playersCount === "number" && (
                      <span className="text-slate-300">{team.playersCount} jug.</span>
                    )}
                    {locked && <span className="text-stage-gold/80">lleno</span>}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] uppercase tracking-wide text-slate-500">
            Para mantener equipos parejos, los más llenos se bloquean automáticamente.
          </p>
        </fieldset>
      )}

      <Button className="w-full" disabled={!canSubmit}>
        <LogIn className="size-4" />
        Entrar
      </Button>
    </form>
  );
}
