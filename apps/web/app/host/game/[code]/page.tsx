import { HostGameClient } from "./host-game-client";
import { RequireHostSession } from "@/components/auth/RequireHostSession";

export default async function HostGamePage({ params }: { params: Promise<{ code: string }> }) {
  const { code: rawCode } = await params;
  return (
    <RequireHostSession>
      <HostGameClient code={rawCode.toUpperCase()} />
    </RequireHostSession>
  );
}
