import { PlayerGameClient } from "./player-client";

export default async function PlayerPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return <PlayerGameClient code={code.toUpperCase()} />;
}
