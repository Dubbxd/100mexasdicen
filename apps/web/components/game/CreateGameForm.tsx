"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CreateGameForm({ onCreate }: { onCreate?: (value: { name: string; questionBankId: string }) => void }) {
  const [name, setName] = useState("Noche de encuesta");
  const [questionBankId, setQuestionBankId] = useState("");

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        onCreate?.({ name, questionBankId });
      }}
    >
      <Input placeholder="Nombre de partida" value={name} onChange={(event) => setName(event.target.value)} />
      <Input placeholder="ID de banco de preguntas" value={questionBankId} onChange={(event) => setQuestionBankId(event.target.value)} />
      <Button className="w-full" disabled={!name.trim() || !questionBankId.trim()}>
        <Plus className="size-4" />
        Crear sala
      </Button>
    </form>
  );
}
