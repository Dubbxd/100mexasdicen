import { describe, expect, it } from "vitest";
import { normalizeAnswer, scoreTextMatch } from "./normalize";

describe("normalizeAnswer", () => {
  it("removes accents, symbols and extra spaces", () => {
    expect(normalizeAnswer("  Tacos al Pastor!!! ")).toBe("tacos al pastor");
  });

  it("scores exact and partial matches", () => {
    expect(scoreTextMatch("Lavarse los dientes", "lavarse los dientes")).toBe(1);
    expect(scoreTextMatch("Lavarse los dientes", "dientes")).toBeGreaterThan(0.8);
  });
});
