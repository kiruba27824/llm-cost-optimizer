import { useState, useEffect } from "react";
import {
  calculateCost,
  compareModels,
  recommendDowngrade,
  calculateOptimizedCost,
  parseWorkloads,
} from "./utils/costEngine";
import { models as availableModels } from "./data/models";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

const money = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);
};

function App() {
  const [requests, setRequests] = useState(100000);
  const [inputTokens, setInputTokens] = useState(1000);
  const [outputTokens, setOutputTokens] = useState(500);
  const [workloadText, setWorkloadText] = useState(
  "Customer support chatbot, 100000, 1000, 500\nDocument summarization, 50000, 2000, 800"
  
);
  const [backendStatus, setBackendStatus] = useState("Checking...");
  useEffect(() => {
  fetch(`${API_BASE_URL}/api/health`)
    .then((response) => response.json())
    .then((data) => setBackendStatus(data.status))
    .catch(() => setBackendStatus("Disconnected"));
}, []);

const [aiDescription, setAiDescription] = useState("");
const [aiResult, setAiResult] = useState(null);
const [aiLoading, setAiLoading] = useState(false);
const [aiError, setAiError] = useState("");

  const [parsedWorkloads, setParsedWorkloads] = useState([]);
  const [workloadError, setWorkloadError] = useState("");

  const [selectedModel, setSelectedModel] = useState(
     availableModels[0].name
   );

const model = availableModels.find(
  (item) => item.name === selectedModel
);

const costResult = calculateCost({
  requests,
  inputTokens,
  outputTokens,
  inputPrice: model.input,
  outputPrice: model.output,
});

const currentCost = costResult.totalCost;
const optimizedResult = calculateOptimizedCost({
  requests,
  inputTokens,
  outputTokens,
  inputPrice: model.input,
  outputPrice: model.output,
  cacheHitRate: 0,
  batchRate: 0,
  routedRate: 0,
  committedCapacity: false,
});

const optimizedCost = optimizedResult.optimizedCost;
const savings = currentCost - optimizedCost;

const savingsPercentage =
  currentCost > 0
    ? (savings / currentCost) * 100
    : 0;
const modelComparisons = compareModels({
  models: availableModels,
  requests,
  inputTokens,
  outputTokens,
});

const recommendations = recommendDowngrade({
  models: availableModels,
  currentModel: model,
  requests,
  inputTokens,
  outputTokens,
});

const bestDowngradeSavings = recommendations.length
  ? Math.max(...recommendations.map((model) => model.monthlySavings))
  :0;


const handleAIAnalyze = async () => {
  setAiLoading(true);
  setAiError("");
  setAiResult(null);

  try {
     const response = await fetch(`${API_BASE_URL}/api/analyze-workload`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        description: aiDescription,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI analysis failed.");
    }

    setAiResult(data);
  } catch (error) {
    setAiError(error.message);
  } finally {
    setAiLoading(false);
  }
};

const handleAnalyzeWorkloads = () => {
  setWorkloadError("");

  try {
    const workloads = parseWorkloads(workloadText);

    if (!workloads.length) {
      setWorkloadError("Please enter at least one valid workload.");
      return;
    }

    const totalRequests = workloads.reduce(
      (sum, item) => sum + item.requests,
      0
    );

    const totalInputTokens = workloads.reduce(
      (sum, item) => sum + item.requests * item.inputTokens,
      0
    );

    const totalOutputTokens = workloads.reduce(
      (sum, item) => sum + item.requests * item.outputTokens,
      0
    );

    setRequests(totalRequests);
    setInputTokens(
      totalRequests ? totalInputTokens / totalRequests : 0
    );
    setOutputTokens(
      totalRequests ? totalOutputTokens / totalRequests : 0
    );

    setParsedWorkloads(workloads);
  } catch (error) {
    setWorkloadError(error.message || "Invalid workload data.");
  }
};

const handleApplyAIWorkloads = () => {
  const workloads = aiResult?.workloads ?? [];

  if (!workloads.length) return;

  const totalRequests = workloads.reduce(
    (sum, item) => sum + item.requests,
    0
  );

  const totalInputTokens = workloads.reduce(
    (sum, item) => sum + item.requests * item.inputTokens,
    0
  );

  const totalOutputTokens = workloads.reduce(
    (sum, item) => sum + item.requests * item.outputTokens,
    0
  );

  setRequests(totalRequests);
  setInputTokens(
    totalRequests ? totalInputTokens / totalRequests : 0
  );
  setOutputTokens(
    totalRequests ? totalOutputTokens / totalRequests : 0
  );

  setParsedWorkloads(workloads);
  setWorkloadError("");
};
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-2xl font-bold text-cyan-400">Meterline</h1>
          <p className="mb-4 text-sm text-slate-400">
  Backend Status:{" "}
  <span className={backendStatus === "OK" ? "text-green-400" : "text-red-400"}>
    {backendStatus}
  </span>
</p>
          <span className="text-sm text-slate-400">LLM Cost Optimizer</span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <section className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Optimize your AI infrastructure
          </p>
          <h2 className="text-4xl font-bold md:text-5xl">
            Stop Overpaying for <span className="text-cyan-400">LLMs.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Analyze your AI workload, compare model costs, and discover
            opportunities to reduce your LLM spending.
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
            <h3 className="mb-6 text-xl font-semibold">Your AI workload</h3>
            <label className="mb-2 block text-sm text-slate-300">
  Describe your AI workloads
</label>

<div className="mb-6 rounded-lg border border-slate-700 p-4">
  <h3 className="mb-2 text-lg font-semibold text-cyan-300">
    AI Workload Analysis
  </h3>

  <textarea
    value={aiDescription}
    onChange={(e) => setAiDescription(e.target.value)}
    rows={3}
    placeholder="Example: I handle 100,000 customer support requests monthly. Each request uses around 1,000 input tokens and 500 output tokens."
    className="mb-3 w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-sm"
  />

  <button
    type="button"
    onClick={handleAIAnalyze}
    disabled={aiLoading || !aiDescription.trim()}
    className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-slate-950 disabled:opacity-50"
  >
    {aiLoading ? "Analyzing..." : "AI Analyze"}
  </button>

  {aiError && (
    <p className="mt-3 text-sm text-red-400">{aiError}</p>
  )}

  {aiResult && (
    <div className="mt-4 rounded-lg border border-slate-700 p-4">
      <h4 className="mb-3 font-semibold text-green-400">
        AI Analysis Result
      </h4>

      {aiResult.workloads.map((item, index) => (
        <div
          key={index}
          className="mb-4 rounded-lg border border-slate-700 p-4 text-sm text-slate-300"
        >
          <label className="mb-1 block">Workload Name</label>
          <input
            type="text"
            value={item.name}
            onChange={(e) => {
              const updated = [...aiResult.workloads];
              updated[index] = { ...item, name: e.target.value };
              setAiResult({ ...aiResult, workloads: updated });
            }}
            className="mb-3 w-full rounded border border-slate-600 bg-slate-800 p-2"
          />

          <label className="mb-1 block">Monthly Requests</label>
          <input
            type="number"
            min="0"
            value={item.requests}
            onChange={(e) => {
              const updated = [...aiResult.workloads];
              updated[index] = {
                ...item,
                requests: Number(e.target.value),
              };
              setAiResult({ ...aiResult, workloads: updated });
            }}
            className="mb-3 w-full rounded border border-slate-600 bg-slate-800 p-2"
          />

          <label className="mb-1 block">Input Tokens</label>
          <input
            type="number"
            min="0"
            value={item.inputTokens}
            onChange={(e) => {
              const updated = [...aiResult.workloads];
              updated[index] = {
                ...item,
                inputTokens: Number(e.target.value),
              };
              setAiResult({ ...aiResult, workloads: updated });
            }}
            className="mb-3 w-full rounded border border-slate-600 bg-slate-800 p-2"
          />

          <label className="mb-1 block">Output Tokens</label>
          <input
            type="number"
            min="0"
            value={item.outputTokens}
            onChange={(e) => {
              const updated = [...aiResult.workloads];
              updated[index] = {
                ...item,
                outputTokens: Number(e.target.value),
              };
              setAiResult({ ...aiResult, workloads: updated });
            }}
            className="mb-3 w-full rounded border border-slate-600 bg-slate-800 p-2"
          />

          <p className="mt-2">
            Inferred: {item.inferred ? "Yes" : "No"}
          </p>

          <button
  type="button"
  onClick={handleApplyAIWorkloads}
  className="mt-4 rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-white hover:bg-cyan-600"
>
  Use These Workloads for Cost Calculation
</button>
        </div>
      ))}
    </div>
  )}
</div>

<textarea
  value={workloadText}
  onChange={(e) => setWorkloadText(e.target.value)}
  rows={5}
  placeholder="Enter each workload on a separate line..."
  className="mb-6 w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-sm"
/>
<button
  type="button"
  onClick={handleAnalyzeWorkloads}
  className="mb-4 w-full rounded-lg bg-cyan-500 px-4 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
>
  Analyze Workloads
</button>

{workloadError && (
  <p className="mb-4 text-sm text-red-400">{workloadError}</p>
)}

{parsedWorkloads.length > 0 && (
  <div className="mb-6 rounded-lg border border-slate-700 p-4">
    <p className="mb-2 font-semibold text-cyan-300">
      Parsed Workloads ({parsedWorkloads.length})
    </p>

    {parsedWorkloads.map((item, index) => (
      <p key={index} className="text-sm text-slate-300">
        {item.name} — {item.requests.toLocaleString()} requests
      </p>
    ))}
  </div>
)}

<p className="mb-5 text-xs text-slate-500">
  Enter multiple workloads, one per line. Example:
  Customer support chatbot, document summarization.
</p>

            <label className="mb-2 block text-sm text-slate-300">
              Select current model
            </label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="mb-6 w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
            >
            {availableModels.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} — {item.provider}
              </option>
         ))}
            </select>

            <label className="mb-2 block text-sm text-slate-300">
              Monthly requests
            </label>
            <input
              type="number"
              min="0"
              value={requests}
              onChange={(e) => setRequests(Math.max(0, Number(e.target.value)))}
              className="mb-6 w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
            />

            <label className="mb-2 block text-sm text-slate-300">
              Average input tokens per request
            </label>
            <input
              type="number"
              min="0"
              value={inputTokens}
              onChange={(e) => setInputTokens(Math.max(0, Number(e.target.value)))}
              className="mb-6 w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
            />

            <label className="mb-2 block text-sm text-slate-300">
              Average output tokens per request
            </label>
            <input
              type="number"
              min="0"
              value={outputTokens}
              onChange={(e) => setOutputTokens(Math.max(0, Number(e.target.value)))}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
            />
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
            <h3 className="mb-6 text-xl font-semibold">Cost analysis</h3>
            <div className="mb-5 grid grid-cols-2 gap-3">
  {[
    ["Standard cost", optimizedResult.standardCost],
    ["Cached cost", optimizedResult.cachedCost],
    ["Batch cost", optimizedResult.batchCost],
    ["Routed cost", optimizedResult.routedCost],
  ].map(([label, value]) => (
    <div key={label} className="rounded-lg bg-slate-800 p-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-2 font-semibold text-cyan-400">
        {money(value)}
      </p>
    </div>
  ))}
</div>

            <div className="mb-5 rounded-xl bg-slate-800 p-5">
              <p className="text-sm text-slate-400">Current monthly cost</p>
              <p className="mt-2 text-3xl font-bold">{money(currentCost)}</p>
            </div>

            <div className="mb-5 rounded-xl bg-cyan-950 p-5">
              <p className="text-sm text-cyan-300">Estimated optimized cost</p>
              <p className="mt-2 text-3xl font-bold text-cyan-400">
                {money(optimizedCost)}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-800 bg-emerald-950/50 p-5">
  <p className="text-sm text-emerald-300">Estimated monthly savings</p>
  <p className="mt-2 text-3xl font-bold text-emerald-400">
    {money(savings)}
  </p>
  <p className="mt-1 text-sm text-emerald-300">
    {savingsPercentage.toFixed(1)}% estimated savings
  </p>
</div>
            <div className="mt-4 rounded-xl border border-cyan-500/30 bg-slate-800 p-5">
  <p className="text-sm text-cyan-300">
    Potential savings from model downgrade
  </p>
  <h2 className="mt-2 text-2xl font-bold text-cyan-400">
    ${bestDowngradeSavings.toFixed(2)}
  </h2>
</div>

            <p className="mt-5 text-xs leading-5 text-slate-500">
              Prototype only: Cache, batch, routing and committed-capacity
              discounts currently use illustrative assumptions. Model prices
             must be verified against official provider pricing before
             treating these results as actual savings.
            </p>
          </section>
        </div>
           <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-7">
  <h3 className="mb-2 text-xl font-semibold">
    Compare LLM Models
  </h3>

  <p className="mb-6 text-sm text-slate-400">
    Compare estimated monthly costs across available models.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      <thead className="border-b border-slate-700 text-slate-400">
        <tr>
          <th className="p-3">Model</th>
          <th className="p-3">Provider</th>
          <th className="p-3">Tier</th>
          <th className="p-3">Monthly cost</th>
        </tr>
      </thead>

      <tbody>
        {modelComparisons.slice(0, 3).map((item) => (
          <tr key={item.name} className="border-b border-slate-800">
            <td className="p-3 font-medium">{item.name}</td>
            <td className="p-3 text-slate-400">{item.provider}</td>
            <td className="p-3 text-slate-400">{item.tier}</td>
            <td className="p-3 font-semibold text-cyan-400">
              {money(item.monthlyCost)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</section>
<section className="mt-8 rounded-2xl border border-emerald-800 bg-slate-900 p-7">
  <h3 className="mb-2 text-xl font-semibold">
    Model Downgrade Recommendations
  </h3>

  <p className="mb-6 text-sm text-slate-400">
    Explore lower-cost alternatives for your current workload.
  </p>

  {recommendations.length > 0 ? (
    <div className="space-y-4">
      {recommendations.slice(0, 3).map((item) => (
        <div
          key={item.name}
          className="flex flex-col justify-between gap-3 rounded-xl border border-slate-700 p-4 sm:flex-row"
        >
          <div>
            <h4 className="font-semibold">{item.name}</h4>
            <p className="text-sm text-slate-400">
              {item.provider} · {item.tier}
            </p>
            <p className="mt-2 text-sm text-cyan-400">
              Monthly cost: {money(item.monthlyCost)}
            </p>
          </div>

          <div className="text-emerald-400">
            <p className="text-sm">Potential monthly savings</p>
            <p className="text-xl font-bold">
              {money(item.monthlySavings)}
            </p>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <p className="text-slate-400">
      No cheaper alternatives found for this workload.
    </p>
  )}
</section>
      </main>
    </div>
  );
}

export default App;