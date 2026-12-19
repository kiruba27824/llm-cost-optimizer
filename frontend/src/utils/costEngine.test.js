import { describe, it, expect } from "vitest";
import { calculateCost } from "./costEngine";

describe("LLM Cost Engine", () => {
  it("calculates input and output costs correctly", () => {
    const result = calculateCost({
      requests: 100000,
      inputTokens: 1000,
      outputTokens: 500,
      inputPrice: 2.5,
      outputPrice: 10,
    });

    expect(result.inputCost).toBe(250);
    expect(result.outputCost).toBe(500);
    expect(result.totalCost).toBe(750);
  });

  it("returns zero when requests are zero", () => {
    const result = calculateCost({
      requests: 0,
      inputTokens: 1000,
      outputTokens: 500,
      inputPrice: 2.5,
      outputPrice: 10,
    });

    expect(result.totalCost).toBe(0);
  });

  it("returns zero when token counts are zero", () => {
    const result = calculateCost({
      requests: 100000,
      inputTokens: 0,
      outputTokens: 0,
      inputPrice: 2.5,
      outputPrice: 10,
    });

    expect(result.totalCost).toBe(0);
  });

  it("does not double-count input and output costs", () => {
    const result = calculateCost({
      requests: 1000,
      inputTokens: 1000,
      outputTokens: 1000,
      inputPrice: 1,
      outputPrice: 2,
    });

    expect(result.inputCost).toBe(1);
    expect(result.outputCost).toBe(2);
    expect(result.totalCost).toBe(3);
  });

  it("rejects negative values", () => {
    expect(() =>
      calculateCost({
        requests: -100,
        inputTokens: 1000,
        outputTokens: 500,
        inputPrice: 2.5,
        outputPrice: 10,
      })
    ).toThrow();
  });

  it("rejects invalid numeric values", () => {
    expect(() =>
      calculateCost({
        requests: NaN,
        inputTokens: 1000,
        outputTokens: 500,
        inputPrice: 2.5,
        outputPrice: 10,
      })
    ).toThrow();
  });
  it("handles fractional token prices", () => {
  const result = calculateCost({
    requests: 1000,
    inputTokens: 1000,
    outputTokens: 500,
    inputPrice: 0.15,
    outputPrice: 0.6,
  });

  expect(result.inputCost).toBeCloseTo(0.15);
  expect(result.outputCost).toBeCloseTo(0.3);
  expect(result.totalCost).toBeCloseTo(0.45);
});

it("rejects infinite values", () => {
  expect(() =>
    calculateCost({
      requests: Infinity,
      inputTokens: 1000,
      outputTokens: 500,
      inputPrice: 2.5,
      outputPrice: 10,
    })
  ).toThrow();
});
});