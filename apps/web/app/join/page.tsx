"use client";

import { useRouter } from "next/navigation";
import { GameShell } from "@/components/layout/GameShell";
import { BackButton } from "@/components/layout/HeaderNav";
import { Card } from "@/components/ui/card";
import { JoinGameForm } from "@/components/game/JoinGameForm";

export default function JoinPage() {
  const router = useRouter();

  return (
    <GameShell actions={<BackButton href="/" label="Inicio" />}>
      <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center">
        <Card className="w-full">
          <h2 className="mb-4 text-2xl font-black">Entrar a sala</h2>
          <JoinGameForm onJoin={({ code }) => router.push(`/play/${code}`)} />
        </Card>
      </div>
    </GameShell>
  );
}
