"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, DoorOpen, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/authStore";
import { usePlayerStore } from "@/stores/playerStore";
import { disconnectSocket } from "@/lib/socket";

/** Generic back-arrow button. Defaults to router.back(). */
export function BackButton({
  href,
  label = "Volver"
}: {
  href?: string;
  label?: string;
}) {
  const router = useRouter();
  return (
    <Button
      variant="secondary"
      onClick={() => (href ? router.push(href) : router.back())}
      aria-label={label}
    >
      <ArrowLeft className="size-4" />
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}

/** Clears host JWT session, drops the socket, and redirects to login. */
export function HostLogoutButton({ redirect = "/host/login" }: { redirect?: string }) {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  return (
    <Button
      variant="danger"
      onClick={() => {
        try {
          disconnectSocket();
        } catch {
          /* noop */
        }
        logout();
        router.push(redirect);
      }}
      aria-label="Cerrar sesion"
    >
      <LogOut className="size-4" />
      <span className="hidden sm:inline">Salir</span>
    </Button>
  );
}

/** Player exit: clear persisted player + drop socket + return to /join. */
export function LeaveRoomButton({ redirect = "/join" }: { redirect?: string }) {
  const router = useRouter();
  const clearPlayer = usePlayerStore((state) => state.clearPlayer);
  return (
    <Button
      variant="danger"
      onClick={() => {
        if (!window.confirm("¿Salir de la sala? Perderás tu lugar en el equipo.")) return;
        try {
          disconnectSocket();
        } catch {
          /* noop */
        }
        clearPlayer();
        router.push(redirect);
      }}
      aria-label="Salir de la sala"
    >
      <DoorOpen className="size-4" />
      <span className="hidden sm:inline">Salir</span>
    </Button>
  );
}
