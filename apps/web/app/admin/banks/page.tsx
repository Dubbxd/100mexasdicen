"use client";

import { Plus } from "lucide-react";
import { GameShell } from "@/components/layout/GameShell";
import { BackButton, HostLogoutButton } from "@/components/layout/HeaderNav";
import { RequireHostSession } from "@/components/auth/RequireHostSession";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AdminBanksPage() {
  return (
    <RequireHostSession>
      <GameShell
        title="Bancos"
        actions={
          <>
            <BackButton href="/host/dashboard" label="Dashboard" />
            <HostLogoutButton />
          </>
        }
      >
      <Card>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-black">Bancos de preguntas</h2>
          <Button>
            <Plus className="size-4" />
            Nuevo
          </Button>
        </div>
        <div className="mt-6 overflow-hidden rounded-lg border border-stage-line">
          <div className="grid grid-cols-[1fr_120px_120px] bg-slate-950 px-4 py-3 text-sm font-bold uppercase text-slate-400">
            <span>Nombre</span>
            <span>Preguntas</span>
            <span>Estado</span>
          </div>
          <div className="px-4 py-6 text-slate-400">Sin bancos cargados</div>
        </div>
      </Card>
      </GameShell>
    </RequireHostSession>
  );
}
