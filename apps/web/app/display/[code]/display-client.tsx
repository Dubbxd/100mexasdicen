"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getSocket } from "@/lib/socket";
import type { SanitizedGameState } from "@/types/game";
import { PublicDisplayLayout } from "@/components/game/PublicDisplayLayout";
import { PublicStageBackground } from "@/components/layout/PublicStageBackground";

export function DisplayClient({ code }: { code: string }) {
  const socket = useMemo(() => getSocket(), []);
  const [state, setState] = useState<SanitizedGameState | null>(null);

  useEffect(() => {
    function onState(nextState: SanitizedGameState) {
      setState(nextState);
    }

    socket.on("game:state_updated", onState);
    socket.connect();
    socket.emit("display:join", { gameCode: code });

    return () => {
      socket.off("game:state_updated", onState);
    };
  }, [code, socket]);

  return (
    <PublicStageBackground>
      <Link
        href="/"
        className="fixed left-4 top-4 z-20 flex items-center gap-2 rounded-md border border-stage-goldDark bg-stage-curtainDark/70 px-3 py-2 text-xs font-bold uppercase tracking-wide text-stage-gold shadow-glow hover:bg-stage-curtainDark"
        aria-label="Volver al inicio"
      >
        <ArrowLeft className="size-4" />
        Inicio
      </Link>
      <PublicDisplayLayout state={state} />
    </PublicStageBackground>
  );
}
