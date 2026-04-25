export const GAME_STATUSES = [
  "waiting_room",
  "ready",
  "faceoff",
  "team_control",
  "steal_attempt",
  "round_summary",
  "fast_money",
  "finished",
  "paused"
] as const;

export type GameStatus = (typeof GAME_STATUSES)[number];

export const ROUND_STATUSES = [
  "pending",
  "faceoff",
  "team_control",
  "steal_attempt",
  "completed"
] as const;

export type RoundStatus = (typeof ROUND_STATUSES)[number];

export const PLAYER_STATUSES = ["joined", "ready", "disconnected", "kicked"] as const;

export type PlayerStatus = (typeof PLAYER_STATUSES)[number];

export const GAME_MODES = ["classic", "fast_money"] as const;

export type GameMode = (typeof GAME_MODES)[number];

export const CLIENT_ROLES = ["host", "player", "display", "admin"] as const;

export type ClientRole = (typeof CLIENT_ROLES)[number];

export const GAME_EVENT_TYPES = [
  "game_created",
  "player_joined",
  "player_left",
  "team_updated",
  "game_started",
  "game_paused",
  "game_resumed",
  "game_finished",
  "round_started",
  "faceoff_started",
  "buzzer_winner",
  "answer_submitted",
  "answer_suggestion",
  "answer_revealed",
  "strike_added",
  "steal_started",
  "steal_resolved",
  "score_updated",
  "round_completed",
  "fast_money_started",
  "fast_money_answer_submitted",
  "fast_money_completed",
  "timer_started",
  "timer_ended"
] as const;

export type GameEventType = (typeof GAME_EVENT_TYPES)[number];
