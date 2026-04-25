"use client";

import { Plus } from "lucide-react";
import { GameShell } from "@/components/layout/GameShell";
import { BackButton, HostLogoutButton } from "@/components/layout/HeaderNav";
import { RequireHostSession } from "@/components/auth/RequireHostSession";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AdminQuestionsPage() {
  return (
    <RequireHostSession>
      <GameShell
        title="Preguntas"
        actions={
          <>
            <BackButton href="/host/dashboard" label="Dashboard" />
            <HostLogoutButton />
          </>
        }
      >
      <Card>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-black">Preguntas</h2>
          <Button>
            <Plus className="size-4" />
            Nueva
          </Button>
        </div>
        <div className="mt-6 rounded-lg border border-dashed border-stage-line p-8 text-center text-slate-400">Sin preguntas visibles</div>
      </Card>
      </GameShell>
    </RequireHostSession>
  );
}
