"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { GameShell } from "@/components/layout/GameShell";
import { BackButton } from "@/components/layout/HeaderNav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DisplayIndexPage() {
  const router = useRouter();
  const [code, setCode] = useState("");

  const trimmed = code.trim().toUpperCase();
  const canSubmit = trimmed.length >= 4;

  return (
    <GameShell title="Pantalla pública" actions={<BackButton href="/" label="Inicio" />}>
      <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center">
        <Card className="w-full">
          <p className="text-xs font-bold uppercase tracking-wide text-stage-gold">Modo escenario</p>
          <h2 className="mb-2 mt-1 text-2xl font-black">Código de sala</h2>
          <p className="mb-4 text-sm text-slate-400">
            Escribe el código de la partida que quieres proyectar en la pantalla grande.
          </p>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (!canSubmit) return;
              router.push(`/display/${trimmed}`);
            }}
          >
            <Input
              placeholder="Ej. DB3B9F"
              value={code}
              onChange={(event) => setCode(event.target.value.toUpperCase())}
              autoFocus
              maxLength={8}
              className="text-center font-display text-2xl tracking-[0.4em]"
            />
            <Button className="w-full" disabled={!canSubmit}>
              <ExternalLink className="size-4" />
              Abrir pantalla
            </Button>
          </form>
        </Card>
      </div>
    </GameShell>
  );
}
