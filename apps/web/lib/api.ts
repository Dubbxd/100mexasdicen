const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

type RequestOptions = RequestInit & {
  token?: string;
};

export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
  role: "HOST" | "ADMIN";
};

export type AuthSession = {
  accessToken: string;
  user: AuthUser;
};

export type QuestionBankSummary = {
  id: string;
  title: string;
  description?: string | null;
  _count?: {
    questions: number;
  };
};

export type QuestionBankDetail = QuestionBankSummary & {
  questions: Array<{
    id: string;
    questionText: string;
    category?: string | null;
    difficulty?: string | null;
    isActive: boolean;
    answers: Array<{
      id: string;
      answerText: string;
      points: number;
      position: number;
    }>;
  }>;
};

export type CreatedGame = {
  id: string;
  code: string;
  name: string;
  questionBankId: string;
};

export type GameTeamSummary = {
  id: string;
  name: string;
  color: string;
  sortOrder: number;
  players?: Array<{ id: string; name: string; teamId: string | null }>;
};

export type GameSummary = CreatedGame & {
  status: string;
  teams: GameTeamSummary[];
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store"
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: { message: response.statusText } }));
    throw new Error(error.error?.message ?? "Error de API");
  }

  return response.json() as Promise<T>;
}

export const api = {
  login: (body: { email: string; password: string }) =>
    apiRequest<AuthSession>("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  me: (token: string) => apiRequest<{ user: AuthUser }>("/auth/me", { token }),
  getGame: (code: string) => apiRequest<GameSummary>(`/games/${code}`),
  joinGame: (code: string, body: { name: string; teamId?: string; playerId?: string }) =>
    apiRequest(`/games/${code}/join`, { method: "POST", body: JSON.stringify(body) }),
  createGame: (token: string, body: { name: string; questionBankId: string; teamAName?: string; teamBName?: string }) =>
    apiRequest<CreatedGame>("/games", { method: "POST", token, body: JSON.stringify(body) }),
  listBanks: () => apiRequest<QuestionBankSummary[]>("/question-banks"),
  getBank: (id: string) => apiRequest<QuestionBankDetail>(`/question-banks/${id}`)
};
