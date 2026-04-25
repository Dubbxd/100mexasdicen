"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AnswerInput({
  disabled,
  value,
  onChange,
  onSubmit
}: {
  disabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: () => void;
}) {
  return (
    <Card>
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit?.();
        }}
      >
        <Input placeholder="Respuesta" disabled={disabled} value={value ?? ""} onChange={(event) => onChange?.(event.target.value)} />
        <Button disabled={disabled || !value?.trim()} aria-label="Enviar respuesta">
          <Send className="size-4" />
        </Button>
      </form>
    </Card>
  );
}
