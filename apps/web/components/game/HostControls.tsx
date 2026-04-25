"use client";

import { Pause, Play, SkipForward, Square, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HostControls({
  onStart,
  onPause,
  onResume,
  onStrike,
  onComplete,
  onFinish,
  paused,
  disabled
}: {
  onStart?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onStrike?: () => void;
  onComplete?: () => void;
  onFinish?: () => void;
  paused?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-2">
        <Button onClick={onStart} disabled={disabled} className="px-2 text-xs">
          <Play className="size-4" />
          Iniciar
        </Button>
        <Button variant="secondary" onClick={paused ? onResume : onPause} className="px-2 text-xs">
          <Pause className="size-4" />
          {paused ? "Reanudar" : "Pausar"}
        </Button>
        <Button variant="danger" onClick={onStrike} disabled={disabled} className="px-2 text-xs">
          <X className="size-4" />
          Strike
        </Button>
        <Button variant="secondary" onClick={onComplete} disabled={disabled} className="px-2 text-xs">
          <SkipForward className="size-4" />
          Siguiente
        </Button>
      </div>
      <button
        type="button"
        onClick={onFinish}
        className="flex w-full items-center justify-center gap-2 rounded-sm border-2 border-stage-strike/70 bg-transparent px-3 py-2 font-display text-xs uppercase tracking-widest text-stage-strike transition hover:bg-stage-strike/15"
      >
        <Square className="size-3.5" />
        Terminar juego
      </button>
    </div>
  );
}
