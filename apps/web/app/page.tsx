"use client";

import Image from "next/image";
import Link from "next/link";
import { Monitor, Play, Settings, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { MarqueeLights } from "@/components/layout/MarqueeLights";

const actions = [
  {
    href: "/join",
    label: "Unirse",
    icon: Play,
    hint: "Soy jugador",
    accent: "from-stage-blue to-stage-curtainDark",
    border: "border-stage-gold",
    glow: "shadow-[0_0_28px_rgba(242,168,43,0.45)]"
  },
  {
    href: "/host/dashboard",
    label: "Host",
    icon: Settings,
    hint: "Conduzco la partida",
    accent: "from-stage-magenta to-stage-magentaDark",
    border: "border-stage-gold",
    glow: "shadow-[0_0_28px_rgba(230,59,30,0.55)]"
  },
  {
    href: "/display",
    label: "Display",
    icon: Monitor,
    hint: "Pantalla pública",
    accent: "from-stage-gold to-[#9A5D04]",
    border: "border-stage-magenta",
    glow: "shadow-[0_0_28px_rgba(242,168,43,0.65)]"
  }
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-stage-ink">
      {/* Rayos azul real animados detrás del logo (replica del fondo del logo) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative h-[180vmax] w-[180vmax] animate-rays-spin neon-rays opacity-70" />
      </div>
      {/* Brillo radial central */}
      <div className="pointer-events-none absolute inset-0 spotlight" aria-hidden />

      {/* Marquee superior */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pt-6">
        <div className="flex items-center gap-2 rounded-md border-2 border-stage-gold bg-stage-magenta/90 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-stage-white shadow-glow">
          <Sparkles className="size-3.5" />
          en vivo
        </div>
        <div className="hidden flex-1 px-6 sm:block">
          <MarqueeLights count={28} />
        </div>
      </header>

      <section className="relative z-10 grid min-h-[80vh] place-items-center px-4 pb-12">
        <div className="w-full max-w-5xl space-y-10 text-center">
          {/* Logo oficial (PNG transparente) */}
          <div className="relative mx-auto inline-block">
            <Image
              src="/logo.png"
              alt="100 Mexas Dicen"
              width={1200}
              height={520}
              priority
              className="mx-auto h-auto w-full max-w-[min(92vw,900px)] drop-shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
            />
            <p className="mt-4 inline-block rounded-md border border-stage-gold/60 bg-stage-ink/70 px-4 py-2 font-display text-sm uppercase tracking-[0.4em] text-stage-gold text-glow-gold backdrop-blur sm:text-base">
              ¡Que comience el espectáculo!
            </p>
          </div>

          {/* Acciones */}
          <div className="grid gap-4 sm:grid-cols-3">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.href} href={action.href} className="group focus:outline-none">
                  <Card
                    className={`relative flex min-h-44 flex-col items-center justify-center gap-3 overflow-hidden border-4 ${action.border} bg-gradient-to-br ${action.accent} transition-all hover:scale-[1.03] hover:brightness-110 ${action.glow}`}
                  >
                    <Icon className="size-10 text-stage-gold drop-shadow-[0_0_14px_rgba(255,232,168,0.95)] group-hover:animate-neon-pulse" />
                    <span className="font-display text-2xl uppercase tracking-widest text-stage-white text-glow-gold">
                      {action.label}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-stage-white/85">{action.hint}</span>
                  </Card>
                </Link>
              );
            })}
          </div>

          <p className="font-display text-xs uppercase tracking-[0.4em] text-stage-white/85">
            <span className="text-stage-magenta">●</span> Tiempo real
            <span className="px-2 text-stage-blue">●</span> PWA móvil
            <span className="px-2 text-stage-gold">●</span> Modo proyección
          </p>
        </div>
      </section>
    </main>
  );
}
