export type CreateGameDto = {
  name: string;
  questionBankId: string;
  teamAName?: string;
  teamBName?: string;
};

export type JoinGameDto = {
  name: string;
  teamId?: string;
  playerId?: string;
};

export type SelectTeamDto = {
  playerId: string;
  teamId: string;
};

export type StartRoundDto = {
  questionId: string;
  multiplier?: number;
};

export type SubmitAnswerDto = {
  playerId: string;
  rawAnswer: string;
};

export type RevealAnswerDto = {
  answerId: string;
};

export type AddStrikeDto = {
  teamId: string;
};

export type ResolveStealDto = {
  teamId: string;
  answerId?: string;
  isCorrect: boolean;
};

export type StartFastMoneyDto = {
  teamId: string;
  playerOneId: string;
  playerTwoId: string;
};

export type SubmitFastMoneyAnswerDto = {
  playerId: string;
  questionId: string;
  rawAnswer: string;
};
