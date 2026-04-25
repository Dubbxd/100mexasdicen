"use client";

import type { AuthUser } from "@/lib/api";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthStore = {
  token: string | null;
  user: AuthUser | null;
  setSession: (session: { accessToken: string; user: AuthUser }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setSession: (session) => set({ token: session.accessToken, user: session.user }),
      logout: () => set({ token: null, user: null })
    }),
    { name: "100-mexas-host-session" }
  )
);
