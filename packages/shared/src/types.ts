import type { ClientRole, GameEventType, GameMode, GameStatus, PlayerStatus, RoundStatus } from "./enums";

export type JsonRecord = Record<string, unknown>;

export type TeamState = {
  id: string;
  name: string;
  score: number;
  color: string;
  sortOrder: number;
  isActive: boolean;
  players?: PlayerState[];
};

export type PlayerState = {
  id: string;
  name: string;
  teamId: string | null;
  status: PlayerStatus;
  isConnected: boolean;
  joinedAt: string;
};

export type AnswerState = {
  id: string;
  text?: string;
  points?: number;
  position: number;
  isRevealed: boolean;
  aliases?: string[];
};

export type QuestionState = {
  id: string;
  text: string;
  category?: string | null;
  difficulty?: string | null;
  answers: AnswerState[];
};

export type RoundState = {
  id: string;
  roundNumber: number;
  status: RoundStatus;
  multiplier: number;
  strikes: number;
  teamStrikes: Record<string, number>;
  bankedPoints: number;
  awardedPoints: number;
  controlTeamId: string | null;
  stealTeamId: string | null;
  winningTeamId: string | null;
  question: QuestionState | null;
};

export type GameEventState = {
  id: string;
  type: GameEventType;
  payload: JsonRecord;
  createdAt: string;
};

export type GameState = {
  id: string;
  code: string;
  name: string;
  status: GameStatus;
  mode: GameMode;
  activeTeamId: string | null;
  currentRoundId: string | null;
  teams: TeamState[];
  players: PlayerState[];
  currentRound: RoundState | null;
  events: GameEventState[];
  settings: JsonRecord;
};

export type SanitizedGameState = Omit<GameState, "events"> & {
  role: ClientRole;
  events?: GameEventState[];
};

export type AnswerSuggestion = {
  answerId: string;
  answerText: string;
  points: number;
  score: number;
  needsHostApproval: boolean;
};

export type SocketErrorPayload = {
  code: string;
  message: string;
  details?: JsonRecord;
};
