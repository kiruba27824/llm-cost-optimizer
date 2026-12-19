import { z } from "zod";

export const workloadSchema = z.object({
  workloads: z.array(
    z.object({
      name: z.string().min(1),
      requests: z.number().nonnegative(),
      inputTokens: z.number().nonnegative(),
      outputTokens: z.number().nonnegative(),
      inferred: z.boolean(),
    })
  ).min(1),
});

export async function analyzeWorkload(description) {
  const response = await fetch("http://localhost:11434/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama3.2:3b",
      stream: false,
      format: "json",
      messages: [
        {
          role: "system",
          content: `Convert the user's description into structured workload data.

Return ONLY valid JSON in this format:
{
  "workloads": [
    {
      "name": "Customer support",
      "requests": 100000,
      "inputTokens": 1000,
      "outputTokens": 500,
      "inferred": false
    }
  ]
}

Rules:
- Extract workload names and numeric values from the user's description.
- Never mark a value as provided unless the user explicitly stated it.
- If requests are missing, estimate them and set inferred to true.
- If inputTokens are missing, estimate them and set inferred to true.
- If outputTokens are missing, estimate them and set inferred to true.
- If even one or more values are estimated, set inferred to true for that workload.
- If all three numeric values are explicitly provided, set inferred to false.
- Never invent exact values and pretend they were provided.
- Use non-negative numbers.
- Return at least one workload.`,
        },
        {
          role: "user",
          content: description,
        },
      ],
    }),
    signal: AbortSignal.timeout(60000),
  });

  if (!response.ok) {
    throw new Error("Ollama request failed.");
  }

  const data = await response.json();
  const result = JSON.parse(data.message.content);

 const parsed = workloadSchema.parse(result);

const explicitNumbers =
  description.match(/\b\d+(?:,\d{3})*(?:\.\d+)?\b/g) || [];

return {
  ...parsed,
  workloads: parsed.workloads.map((workload) => ({
    ...workload,
    inferred:
      workload.inferred || explicitNumbers.length < 3,
  })),
}; 
}