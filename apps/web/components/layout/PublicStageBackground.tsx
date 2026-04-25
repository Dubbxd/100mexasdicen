import { MarqueeLights } from "./MarqueeLights";

/**
 * PublicStageBackground — original "theatre stage" backdrop with side velvet
 * curtains, an arc of marquee bulbs across the top, and a soft spotlight on
 * the central play area. Inspired by the classic game-show genre, not a copy
 * of any specific set.
 */
export function PublicStageBackground({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-stage-ink">
      {/* Backdrop wash */}
      <div className="pointer-events-none absolute inset-0 spotlight" aria-hidden />

      {/* Left curtain */}
      <div
        className="pointer-events-none absolute left-0 top-0 hidden h-full w-[14vw] curtain-panel-left lg:block"
        aria-hidden
      />
      {/* Right curtain */}
      <div
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-[14vw] curtain-panel-right lg:block"
        aria-hidden
      />

      {/* Top marquee strip */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-stage-curtainDark via-stage-curtain to-transparent" aria-hidden />
      <div className="absolute inset-x-6 top-3 hidden lg:block">
        <MarqueeLights count={36} />
      </div>

      {/* Bottom marquee strip */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-stage-curtainDark via-stage-curtain/60 to-transparent" aria-hidden />
      <div className="absolute inset-x-6 bottom-2 hidden lg:block">
        <MarqueeLights count={36} />
      </div>

      <div className="relative z-10 flex min-h-[100dvh] w-full items-stretch justify-center p-2 sm:p-4 lg:p-6">{children}</div>
    </main>
  );
}
