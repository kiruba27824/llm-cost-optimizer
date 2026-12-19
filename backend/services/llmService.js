import OpenAI from "openai";
import { z } from "zod";

const getClient = () => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY environment variable is missing.");
  }

  return new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
    timeout: 60000,
  });
};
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
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not configured.");
  }

  const response = await getClient().chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
      {
        role: "system",
        content: `Convert the user's description into structured workload data.

Return ONLY valid JSON:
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
- Extract workload names and numeric values.
- Never pretend estimated values were provided.
- Estimate missing values and set inferred to true.
- If any value is estimated, set inferred to true.
- If all three numeric values are explicitly provided, set inferred to false.
- Use non-negative numbers.
- Return at least one workload.`,
      },
      {
        role: "user",
        content: description,
      },
    ],
    response_format: {
      type: "json_object",
    },
  });

  const content = response.choices[0]?.message?.content;

  if (!content) {
    throw new Error("AI returned an empty response.");
  }

  const result = JSON.parse(content);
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