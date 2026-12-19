# LLM Cost Optimizer

A web application that helps businesses estimate monthly Large Language Model (LLM) API costs, compare model pricing and discover potential cost-saving opportunities.

## Live Application

**Frontend:** https://llm-cost-optimizer-psi.vercel.app/

**Backend:** https://llm-cost-optimizer-70v4.onrender.com

**GitHub Repository:** https://github.com/kiruba27824/llm-cost-optimizer

## Features

- Manual workload entry.
- AI-powered natural-language workload extraction.
- Editable AI-extracted workload information.
- Structured AI responses with Zod validation.
- Monthly input and output token cost calculation.
- Model comparison across six providers.
- Model downgrade recommendations.
- Estimated monthly savings.
- Input validation and error handling.
- Separate frontend and backend deployment.

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- Zod

**AI Integration**
- Groq API
- OpenAI-compatible API client
- JSON structured responses

**Deployment and Tools**
- Vercel
- Render
- Git
- GitHub
- VS Code

## Supported Providers

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Together AI

## Project Structure

```text
llm-cost-optimizer/
│
├── .github/
│   └── workflows/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   └── utils/
│   └── package.json
│
├── backend/
│   ├── services/
│   ├── server.js
│   └── package.json
│
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── CUSTOMER_CONVERSATIONS.md
├── DEVLOG.md
├── GTM.md
├── LANDING_COPY.md
├── METRICS.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── README.md
├── RETRO.md
├── TESTS.md
└── UNIT_ECONOMICS.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Groq API key for AI workload analysis

### 1. Clone the repository

```bash
git clone https://github.com/kiruba27824/llm-cost-optimizer.git

cd llm-cost-optimizer
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 4. Configure backend environment variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
GROQ_API_KEY=your_groq_api_key
```

Never commit your actual API key to GitHub.

### 5. Start the backend

From the backend directory:

```bash
npm run dev
```

Backend runs at:

http://localhost:5000

### 6. Start the frontend

From the frontend directory:

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173

## Cost Calculation

The application estimates monthly API costs using input and output token consumption.

```text
Input Cost =
(Requests × Input Tokens × Input Price) / 1,000,000

Output Cost =
(Requests × Output Tokens × Output Price) / 1,000,000

Total Cost = Input Cost + Output Cost
```

The cost engine performs deterministic calculations using the configured model pricing data.

AI is used to extract workload information from natural-language descriptions. Extracted information is validated before being used by the calculator.

## Screenshots

### 1. Main Dashboard

![Main Dashboard](screenshots/dashboard.jpeg)

### 2. AI Workload Analysis

![AI Workload Analysis](screenshots/ai-workload-analysis.jpeg)

### 3. Model Cost Comparison

![Cost Comparison](screenshots/cost-comparison.jpeg)

## Demo Video

Watch the project demonstration:

[LLM Cost Optimizer Demo Video](demo/llm-cost-optimizer-demo.mp4)

## Documentation

- [Architecture](ARCHITECTURE.md)
- [Build Log](BUILD_LOG.md)
- [Development Log](DEVLOG.md)
- [Customer Conversations](CUSTOMER_CONVERSATIONS.md)
- [Pricing Sources](PRICING_SOURCES.md)
- [Model Tiers](MODEL_TIERS.md)
- [LLM Prompts](PROMPTS.md)
- [Test Documentation](TESTS.md)
- [Retrospective](RETRO.md)
- [Go-To-Market Strategy](GTM.md)
- [Unit Economics](UNIT_ECONOMICS.md)
- [Landing Page Copy](LANDING_COPY.md)
- [Product Metrics](METRICS.md)

## Current Limitations

- The application is an MVP.
- Model pricing and availability require periodic verification against official provider sources.
- Cost estimates depend on the accuracy of the configured pricing data and workload inputs.
- AI-generated workload values may require user review.
- Persistent database storage and additional production safeguards require further implementation and verification.
- Customer discovery interviews are not yet completed.

## Author

**Kirubamalini S**

B.Sc Computer Science

LLM Cost Optimizer - Web Development Project