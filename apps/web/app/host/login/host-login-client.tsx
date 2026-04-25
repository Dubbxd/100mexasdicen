"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LogIn } from "lucide-react";
import { api } from "@/lib/api";
import { useAuthStore } from "@/stores/authStore";
import { GameShell } from "@/components/layout/GameShell";
import { BackButton } from "@/components/layout/HeaderNav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const SAFE_NEXT = /^\/(host|admin|display|play|join)(\/[\w%\-\/\[\]]*)?$/i;

export function HostLoginClient() {
  const router = useRouter();
  const params = useSearchParams();
  const token = useAuthStore((state) => state.token);
  const setSession = useAuthStore((state) => state.setSession);
  const [email, setEmail] = useState("host@100mexas.local");
  const [password, setPassword] = useState("ChangeMe123!");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Sanitize the `next` redirect to prevent open-redirect via crafted URLs.
  const rawNext = params.get("next");
  const decodedNext = rawNext ? decodeURIComponent(rawNext) : null;
  const next = decodedNext && SAFE_NEXT.test(decodedNext) ? decodedNext : "/host/dashboard";

  // If already logged in, skip the login screen.
  useEffect(() => {
    if (token) router.replace(next);
  }, [token, next, router]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const session = await api.login({ email, password });
      setSession(session);
      router.push(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo iniciar sesion");
    } finally {
      setLoading(false);
    }
  }

  return (
    <GameShell title="Host" actions={<BackButton href="/" label="Inicio" />}>
      <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center">
        <Card className="w-full">
          <h2 className="mb-1 text-2xl font-black">Iniciar sesión</h2>
          <p className="mb-4 text-xs text-slate-400">Acceso restringido al conductor del show.</p>
          <form className="space-y-3" onSubmit={submit}>
            <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
            <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
            {error && <p className="rounded-lg border border-stage-red bg-stage-red/10 p-3 text-sm text-red-100">{error}</p>}
            <Button className="w-full" disabled={loading}>
              <LogIn className="size-4" />
              {loading ? "Entrando" : "Entrar"}
            </Button>
          </form>
        </Card>
      </div>
    </GameShell>
  );
}
