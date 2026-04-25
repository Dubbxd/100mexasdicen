"use client";

import { GameShell } from "@/components/layout/GameShell";
import { BackButton, HostLogoutButton } from "@/components/layout/HeaderNav";
import { RequireHostSession } from "@/components/auth/RequireHostSession";
import { CreateGameClient } from "./create-game-client";

export default function CreateHostGamePage() {
  return (
    <RequireHostSession>
      <GameShell
        title="Crear partida"
        actions={
          <>
            <BackButton href="/host/dashboard" label="Dashboard" />
            <HostLogoutButton />
          </>
        }
      >
        <div className="mx-auto max-w-lg">
          <CreateGameClient />
        </div>
      </GameShell>
    </RequireHostSession>
  );
}
