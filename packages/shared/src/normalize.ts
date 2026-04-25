export function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{Letter}\p{Number}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function scoreTextMatch(expected: string, received: string): number {
  const left = normalizeAnswer(expected);
  const right = normalizeAnswer(received);

  if (!left || !right) {
    return 0;
  }

  if (left === right) {
    return 1;
  }

  if (left.includes(right) || right.includes(left)) {
    return 0.86;
  }

  const leftTokens = new Set(left.split(" "));
  const rightTokens = new Set(right.split(" "));
  const overlap = [...rightTokens].filter((token) => leftTokens.has(token)).length;
  const total = new Set([...leftTokens, ...rightTokens]).size;

  return total === 0 ? 0 : overlap / total;
}
