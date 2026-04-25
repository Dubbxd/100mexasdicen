"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type PlayerStore = {
  playerId: string | null;
  playerName: string;
  teamId: string | null;
  setPlayer: (player: { id: string; name: string; teamId?: string | null }) => void;
  clearPlayer: () => void;
};

export const usePlayerStore = create<PlayerStore>()(
  persist(
    (set) => ({
      playerId: null,
      playerName: "",
      teamId: null,
      setPlayer: (player) =>
        set({
          playerId: player.id,
          playerName: player.name,
          teamId: player.teamId ?? null
        }),
      clearPlayer: () => set({ playerId: null, playerName: "", teamId: null })
    }),
    { name: "100-mexas-player" }
  )
);
