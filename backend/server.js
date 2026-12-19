import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { analyzeWorkload } from "./services/llmService.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => {
  res.json({
    message: "LLM Cost Optimizer API is running!",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    service: "LLM Cost Optimizer Backend",
  });
});

app.post("/api/analyze-workload", async (req, res) => {
  try {
    const { description } = req.body;

    if (!description || typeof description !== "string" || description.trim().length < 5) {
      return res.status(400).json({
        error: "Please provide a valid workload description.",
      });
    }

    if (description.length > 5000) {
      return res.status(400).json({
        error: "Description must be under 5000 characters.",
      });
    }

    const result = await analyzeWorkload(description);

    res.json(result);
  } catch (error) {
    console.error("Workload analysis error:", error.message);

    res.status(500).json({
      error: "Unable to analyze workload. Please try again.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});