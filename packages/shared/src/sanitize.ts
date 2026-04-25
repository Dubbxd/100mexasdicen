import type { ClientRole } from "./enums";
import type { GameState, SanitizedGameState } from "./types";

export function sanitizeGameStateForRole(gameState: GameState, role: ClientRole): SanitizedGameState {
  if (role === "host" || role === "admin") {
    return { ...gameState, role, events: gameState.events };
  }

  const sanitizedRound = gameState.currentRound
    ? {
        ...gameState.currentRound,
        question: gameState.currentRound.question
          ? {
              ...gameState.currentRound.question,
              answers: gameState.currentRound.question.answers.map((answer) =>
                answer.isRevealed
                  ? answer
                  : {
                      id: answer.id,
                      position: answer.position,
                      isRevealed: false
                    }
              )
            }
          : null
      }
    : null;

  return {
    ...gameState,
    role,
    currentRound: sanitizedRound,
    events: role === "display" ? undefined : gameState.events.slice(0, 10)
  };
}
