import type { PlayerState } from "@/types/game";

export function LobbyPlayersList({ players }: { players: PlayerState[] }) {
  return (
    <div className="space-y-2">
      {players.map((player) => (
        <div key={player.id} className="flex items-center justify-between rounded-lg bg-slate-950/60 px-3 py-2">
          <span className="font-bold">{player.name}</span>
          <span className={player.isConnected ? "text-stage-green" : "text-stage-red"}>
            {player.isConnected ? "Conectado" : "Reconectando"}
          </span>
        </div>
      ))}
      {!players.length && <p className="text-sm text-slate-400">Lobby vacio</p>}
    </div>
  );
}
