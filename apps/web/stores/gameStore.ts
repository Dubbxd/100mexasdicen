"use client";

import type { SanitizedGameState } from "@/types/game";
import { create } from "zustand";

type GameStore = {
  state: SanitizedGameState | null;
  isConnected: boolean;
  error: string | null;
  setState: (state: SanitizedGameState) => void;
  setConnected: (isConnected: boolean) => void;
  setError: (error: string | null) => void;
};

export const useGameStore = create<GameStore>((set) => ({
  state: null,
  isConnected: false,
  error: null,
  setState: (state) => set({ state }),
  setConnected: (isConnected) => set({ isConnected }),
  setError: (error) => set({ error })
}));
