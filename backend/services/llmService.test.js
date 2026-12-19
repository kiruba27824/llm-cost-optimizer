import { test } from "node:test";
import assert from "node:assert/strict";
import { workloadSchema } from "./llmService.js";

test("accepts valid workload data", () => {
  const validData = {
    workloads: [
      {
        name: "Customer support",
        requests: 100000,
        inputTokens: 1000,
        outputTokens: 500,
        inferred: false,
      },
    ],
  };

  assert.equal(workloadSchema.safeParse(validData).success, true);
});

test("rejects invalid workload data", () => {
  const invalidData = {
    workloads: [
      {
        name: "",
        requests: -100,
        inputTokens: 1000,
        outputTokens: 500,
        inferred: "false",
      },
    ],
  };

  assert.equal(workloadSchema.safeParse(invalidData).success, false);
});