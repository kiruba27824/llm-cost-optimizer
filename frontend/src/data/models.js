// Standard API prices in USD per 1 million tokens.
// Standard pricing, not batch pricing.
// Sources: official provider pricing pages.
// Last checked: December 19, 2026.

export const models = [
  // OPENAI
  {
    name: "GPT-6 Luna",
    provider: "OpenAI",
    input: 0.10,
    output: 0.50,
    tier: "Small",
  },
  {
    name: "GPT-6.1 Terra",
    provider: "OpenAI",
    input: 1.00,
    output: 5.00,
    tier: "Mid",
  },
  {
    name: "GPT-6.2 Sol",
    provider: "OpenAI",
    input: 2.00,
    output: 10.00,
    tier: "Mid",
  },
  {
    name: "GPT-6.3 Astra",
    provider: "OpenAI",
    input: 8.00,
    output: 40.00,
    tier: "Flagship",
  },

  // ANTHROPIC
  {
    name: "Claude Haiku 5.5",
    provider: "Anthropic",
    input: 0.10,
    output: 0.50,
    tier: "Small",
  },
  {
    name: "Claude Sonnet 5.5",
    provider: "Anthropic",
    input: 2.00,
    output: 10.00,
    tier: "Mid",
  },
  {
    name: "Claude Opus 5.5",
    provider: "Anthropic",
    input: 4.00,
    output: 20.00,
    tier: "Flagship",
  },
// GOOGLE GEMINI
{
  name: "Gemini 3.1 Flash-Lite",
  provider: "Google",
  input: 0.25,
  output: 1.50,
  tier: "Small",
},
{
  name: "Gemini 3 Flash Preview",
  provider: "Google",
  input: 0.50,
  output: 3.00,
  tier: "Mid",
},
{
  name: "Gemini 3.1 Pro Preview",
  provider: "Google",
  input: 2.00,
  output: 12.00,
  tier: "Flagship",
},
  // MISTRAL
  {
    name: "Ministral 3 3B",
    provider: "Mistral",
    input: 0.10,
    output: 0.10,
    tier: "Small",
  },
  {
    name: "Mistral Small 4",
    provider: "Mistral",
    input: 0.15,
    output: 0.60,
    tier: "Mid",
  },
  {
    name: "Mistral Large 4",
    provider: "Mistral",
    input: 0.70,
    output: 2.10,
    tier: "Flagship",
  },

  // DEEPSEEK
{
  name: "deepseek-flash",
  provider: "DeepSeek",
  input: 0.30,
  output: 1.20,
  tier: "Small",
},
{
  name: "deepseek-v4-pro",
  provider: "DeepSeek",
  input: 1.32,
  output: 3.96,
  tier: "Flagship",
},
  // TOGETHER AI - HOSTED OPEN-WEIGHT MODELS
  {
  name: "GLM-5.3-Flash",
  provider: "Together AI",
  input: 0.15,
  output: 0.50,
  tier: "Small",
},
  {
    name: "Inkling 2 Small",
    provider: "Together AI",
    input: 0.30,
    output: 1.00,
    tier: "Mid",
  },
  {
    name: "GLM-5.3",
    provider: "Together AI",
    input: 1.26,
    output: 3.96,
    tier: "Flagship",
  },
];