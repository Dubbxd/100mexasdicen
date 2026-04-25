import { describe, expect, it } from "vitest";
import { GameEngineService } from "./game-engine.service";

describe("GameEngineService", () => {
  it("applies round multipliers deterministically", () => {
    const service = new GameEngineService({} as never);
    expect(service.applyMultiplier(48, 1)).toBe(48);
    expect(service.applyMultiplier(48, 2)).toBe(96);
    expect(service.applyMultiplier(48, 3)).toBe(144);
  });
});
