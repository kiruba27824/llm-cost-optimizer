// Deterministic LLM cost calculation.
// All token prices are expressed in USD per 1 million tokens.

export function calculateCost({
  requests,
  inputTokens,
  outputTokens,
  inputPrice,
  outputPrice,
}) {
  const values = [
    requests,
    inputTokens,
    outputTokens,
    inputPrice,
    outputPrice,
  ];

  if (values.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new Error("All cost inputs must be valid non-negative numbers.");
  }

  const totalInputTokens = requests * inputTokens;
  const totalOutputTokens = requests * outputTokens;

  const inputCost = (totalInputTokens / 1_000_000) * inputPrice;
  const outputCost = (totalOutputTokens / 1_000_000) * outputPrice;

  return {
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost,
  };
}

export function compareModels({
  models,
  requests,
  inputTokens,
  outputTokens,
}) {
  return models.map((model) => {
    const result = calculateCost({
      requests,
      inputTokens,
      outputTokens,
      inputPrice: model.input,
      outputPrice: model.output,
    });

    return {
      ...model,
      monthlyCost: result.totalCost,
    };
  }).sort((a, b) => a.monthlyCost - b.monthlyCost);
}

export function recommendDowngrade({
  models,
  currentModel,
  requests,
  inputTokens,
  outputTokens,
}) {
  const comparisons = compareModels({
    models,
    requests,
    inputTokens,
    outputTokens,
  });

  const currentCost = calculateCost({
    requests,
    inputTokens,
    outputTokens,
    inputPrice: currentModel.input,
    outputPrice: currentModel.output,
  }).totalCost;

  return comparisons
    .filter(
      (model) =>
        model.name !== currentModel.name &&
        model.monthlyCost < currentCost
    )
    .map((model) => ({
      ...model,
      monthlySavings: currentCost - model.monthlyCost,
    }));
}

export function calculateOptimizedCost({
  requests,
  inputTokens,
  outputTokens,
  inputPrice,
  outputPrice,
  cacheHitRate = 0,
  batchRate = 0,
  routedRate = 0,
  routedInputPrice = 0,
  routedOutputPrice = 0,
  committedCapacity = false,
}) {
  const values = [
    requests, inputTokens, outputTokens,
    inputPrice, outputPrice, cacheHitRate,
    batchRate, routedRate, routedInputPrice,
    routedOutputPrice,
  ];

  if (
    values.some((v) => !Number.isFinite(v) || v < 0) ||
    cacheHitRate + batchRate > 1 ||
    routedRate > 1
  ) {
    throw new Error("Invalid optimization inputs");
  }

  const routedRequests = requests * routedRate;
  const normalRequests = requests - routedRequests;

  const normalInput = normalRequests * inputTokens;
  const normalOutput = normalRequests * outputTokens;

  const routedInput = routedRequests * inputTokens;
  const routedOutput = routedRequests * outputTokens;

  // Normal traffic is divided into standard, cached and batch portions.
  const standardRate = 1 - cacheHitRate - batchRate;

  const standardCost =
    (normalInput * standardRate * inputPrice +
      normalOutput * standardRate * outputPrice) / 1_000_000;

  // Illustrative 50% discount assumptions; replace with provider rates.
  const cachedCost =
    (normalInput * cacheHitRate * inputPrice * 0.5 +
      normalOutput * cacheHitRate * outputPrice) / 1_000_000;

  const batchCost =
    (normalInput * batchRate * inputPrice * 0.5 +
      normalOutput * batchRate * outputPrice * 0.5) / 1_000_000;

  const routedCost =
    (routedInput * routedInputPrice +
      routedOutput * routedOutputPrice) / 1_000_000;

  const beforeCapacityDiscount =
    standardCost + cachedCost + batchCost + routedCost;

  const optimizedCost = committedCapacity
    ? beforeCapacityDiscount * 0.8
    : beforeCapacityDiscount;

  return {
    standardCost,
    cachedCost,
    batchCost,
    routedCost,
    optimizedCost,
    committedCapacityApplied: committedCapacity,
  };
}

export function parseWorkloads(text) {
  if (!text.trim()) {
    throw new Error("Enter at least one workload.");
  }

  return text
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => {
      const parts = line.split(",").map((value) => value.trim());

      if (parts.length !== 4) {
        throw new Error(
          "Use this format: name, requests, input tokens, output tokens"
        );
      }

      const [name, requests, inputTokens, outputTokens] = parts;

      const workload = {
        name,
        requests: Number(requests),
        inputTokens: Number(inputTokens),
        outputTokens: Number(outputTokens),
      };

      if (
        !name ||
        [workload.requests, workload.inputTokens, workload.outputTokens]
          .some((value) => !Number.isFinite(value) || value < 0)
      ) {
        throw new Error("Invalid workload values.");
      }

      return workload;
    });
}