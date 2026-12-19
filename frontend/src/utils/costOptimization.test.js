import { describe, it, expect } from "vitest";
import { calculateOptimizedCost } from "./costEngine";

describe("Optimization Engine", () => {
  it("calculates optimized cost correctly", () => {
    const result = calculateOptimizedCost({
      requests: 1000000,
      inputTokens: 1000,
      outputTokens: 500,
      inputPrice: 2,
      outputPrice: 10,
      cacheHitRate: 0.2,
      batchRate: 0.2,
      routedRate: 0.2,
      routedInputPrice: 2,
      routedOutputPrice: 10,
      committedCapacity: true,
    });

    expect(result.optimizedCost).toBeCloseTo(5024);
  });

  it("rejects invalid optimization rates", () => {
    expect(() =>
      calculateOptimizedCost({
        requests: 100,
        inputTokens: 100,
        outputTokens: 50,
        inputPrice: 2,
        outputPrice: 10,
        cacheHitRate: 0.8,
        batchRate: 0.5,
      })
    ).toThrow("Invalid optimization inputs");
  });

  it("does not apply committed capacity discount when disabled", () => {
    const result = calculateOptimizedCost({
      requests: 100,
      inputTokens: 1000,
      outputTokens: 500,
      inputPrice: 2,
      outputPrice: 10,
    });

    expect(result.optimizedCost).toBe(0.7);
  });
});