"use client";

import Link from "next/link";
import { Monitor, Plus, TableProperties } from "lucide-react";
import { GameShell } from "@/components/layout/GameShell";
import { BackButton, HostLogoutButton } from "@/components/layout/HeaderNav";
import { RequireHostSession } from "@/components/auth/RequireHostSession";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuthStore } from "@/stores/authStore";

function HostDashboardContent() {
  const user = useAuthStore((state) => state.user);
  return (
    <GameShell
      title="Host · 100 mexas dicen"
      subtitle={user?.email ? `Sesión: ${user.email}` : undefined}
      actions={
        <>
          <BackButton href="/" label="Inicio" />
          <HostLogoutButton />
        </>
      }
    >
      <div className="grid gap-4 md:grid-cols-[1fr_320px]">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black">Partidas</h2>
            <Link href="/host/create">
              <Button>
                <Plus className="size-4" />
                Nueva
              </Button>
            </Link>
          </div>
          <div className="mt-6 rounded-lg border border-dashed border-stage-line p-8 text-center text-slate-400">Sin partidas activas</div>
        </Card>
        <Card className="space-y-3">
          <h2 className="text-xl font-black">Contenido</h2>
          <Link href="/admin/banks">
            <Button variant="secondary" className="w-full">
              <TableProperties className="size-4" />
              Bancos
            </Button>
          </Link>
          <Link href="/admin/questions">
            <Button variant="secondary" className="w-full">
              <TableProperties className="size-4" />
              Preguntas
            </Button>
          </Link>
          <Link href="/display">
            <Button variant="secondary" className="w-full">
              <Monitor className="size-4" />
              Pantalla pública
            </Button>
          </Link>
        </Card>
      </div>
    </GameShell>
  );
}

export default function HostDashboardPage() {
  return (
    <RequireHostSession>
      <HostDashboardContent />
    </RequireHostSession>
  );
}
