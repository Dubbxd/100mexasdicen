"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { api, type QuestionBankSummary } from "@/lib/api";
import { useAuthStore } from "@/stores/authStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function CreateGameClient() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const [banks, setBanks] = useState<QuestionBankSummary[]>([]);
  const [selectedBankId, setSelectedBankId] = useState("");
  const [name, setName] = useState("Noche de encuesta");
  const [teamAName, setTeamAName] = useState("Equipo Sol");
  const [teamBName, setTeamBName] = useState("Equipo Neon");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const selectedBank = useMemo(
    () => banks.find((bank) => bank.id === selectedBankId) ?? banks[0],
    [banks, selectedBankId]
  );

  useEffect(() => {
    let active = true;

    api
      .listBanks()
      .then((result) => {
        if (!active) return;
        setBanks(result);
        setSelectedBankId((current) => current || result[0]?.id || "");
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : "No se pudieron cargar bancos");
      });

    return () => {
      active = false;
    };
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token || !selectedBank) return;

    setLoading(true);
    setError(null);

    try {
      const game = await api.createGame(token, {
        name,
        questionBankId: selectedBank.id,
        teamAName,
        teamBName
      });
      router.push(`/host/game/${game.code}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo crear la sala");
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <Card className="space-y-4">
        <h2 className="text-2xl font-black">Sesion requerida</h2>
        <Link href="/host/login">
          <Button className="w-full">Entrar como host</Button>
        </Link>
      </Card>
    );
  }

  return (
    <Card>
      <h2 className="mb-4 text-2xl font-black">Nueva sala</h2>
      <form className="space-y-3" onSubmit={submit}>
        <Input placeholder="Nombre de partida" value={name} onChange={(event) => setName(event.target.value)} />
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-300" htmlFor="bank">
            Banco de preguntas
          </label>
          <select
            id="bank"
            className="min-h-12 w-full rounded-lg border border-white/10 bg-slate-950/70 px-3 text-stage-white outline-none focus:border-stage-gold"
            value={selectedBankId}
            onChange={(event) => setSelectedBankId(event.target.value)}
          >
            {banks.map((bank) => (
              <option key={bank.id} value={bank.id}>
                {bank.title} ({bank._count?.questions ?? 0})
              </option>
            ))}
          </select>
        </div>
        <Input placeholder="Equipo A" value={teamAName} onChange={(event) => setTeamAName(event.target.value)} />
        <Input placeholder="Equipo B" value={teamBName} onChange={(event) => setTeamBName(event.target.value)} />
        {error && <p className="rounded-lg border border-stage-red bg-stage-red/10 p-3 text-sm text-red-100">{error}</p>}
        <Button className="w-full" disabled={loading || !selectedBankId}>
          <Plus className="size-4" />
          {loading ? "Creando" : "Crear sala"}
        </Button>
      </form>
    </Card>
  );
}
