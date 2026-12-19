# Build Log - LLM Cost Optimizer

> Project development took place between December 14 and December 19, 2026. Exact working hours were not tracked, so they are not estimated or invented.

## Day 1 - December 14, 2026: Project Setup

**Hours spent:** Not tracked.

**What shipped:**
- Set up the React frontend using Vite.
- Set up the Express backend.
- Configured frontend-to-backend communication.
- Verified the backend health endpoint.

**What I learned:**
- How to organize a frontend and backend in one project.
- How the Vite development server communicates with an Express API.

**What got stuck:**
- A duplicate Vite development process caused a development-server lock conflict.

**Next day's plan:**
- Implement workload cost calculations and model comparisons.

## Day 2 - December 15, 2026: Cost Engine

**Hours spent:** Not tracked.

**What shipped:**
- Implemented input-token and output-token cost calculations.
- Added model comparison and downgrade recommendation functions.
- Added workload text parsing and input validation.
- Created initial cost-engine tests.

**What I learned:**
- How to calculate estimated API costs using token volume and per-million-token prices.
- How to separate deterministic cost calculations from AI-generated data.

**What got stuck:**
- Correctly wiring calculation function arguments and avoiding duplicate declarations in the React component.

**Next day's plan:**
- Build the dashboard and connect it to the cost engine.

## Day 3 - December 16, 2026: Dashboard and Workload Input

**Hours spent:** Not tracked.

**What shipped:**
- Built the React cost-optimizer dashboard.
- Added manual multi-workload input.
- Displayed estimated current costs, optimized costs and model comparisons.
- Added downgrade recommendations and potential-savings displays.

**What I learned:**
- How React state updates drive calculated dashboard results.
- How parsed workload data connects to cost calculations.

**What got stuck:**
- Debugging JSX placement, missing handlers and development-server conflicts.

**Next day's plan:**
- Add natural-language workload extraction using an LLM.

## Day 4 - December 17, 2026: Local LLM Integration

**Hours spent:** Not tracked.

**What shipped:**
- Installed Ollama and downloaded the llama3.2:3b model.
- Connected the Express backend to Ollama.
- Added a workload-analysis endpoint.
- Added Zod validation for structured LLM responses.
- Added frontend AI analysis, editable extracted values and an option to apply them to the calculator.

**What I learned:**
- How to call a locally hosted LLM from a backend service.
- Why LLM output needs schema validation before application use.

**What got stuck:**
- Resolving a backend port conflict and correcting AI result handling.

**Next day's plan:**
- Review model pricing data and prepare project documentation.

## Day 5 - December 18, 2026: Pricing Review and Documentation

**Hours spent:** Not tracked.

**What shipped:**
- Reviewed model data for six providers.
- Updated model entries during the pricing review.
- Created PRICING_SOURCES.md.
- Created MODEL_TIERS.md.
- Created PROMPTS.md.
- Continued preparing project documentation.

**What I learned:**
- Why model pricing and availability need to be checked against provider documentation.
- How to document prompts, model categories and pricing assumptions.

**What got stuck:**
- Some model names and prices still required careful verification against provider pricing pages.

**Next day's plan:**
- Complete deployment, test the hosted AI integration and review the remaining requirements.

## Day 6 - December 19, 2026: Testing, Deployment and Groq Integration

**Hours spent:** Not tracked.

**What shipped:**
- Added backend AI workload extraction using Groq's hosted API.
- Replaced the local Ollama dependency for production workload analysis.
- Integrated the Groq API through the OpenAI-compatible client.
- Added structured JSON response handling and Zod validation.
- Configured the GROQ_API_KEY as a server-side environment variable on Render.
- Deployed the backend to Render.
- Connected the Vercel frontend to the deployed backend.
- Verified that the deployed backend health endpoint responds successfully.
- Tested natural-language workload extraction on the deployed application.
- Confirmed that the AI returned the expected workload name, request count and token values.
- Ran frontend and backend tests and configured GitHub Actions CI.

**What I learned:**
- Why a locally hosted LLM cannot be accessed directly from a separately hosted production backend.
- How to integrate a hosted LLM API securely using server-side environment variables.
- How to deploy and connect independently hosted frontend and backend services.
- Why production testing is important after deployment.

**What got stuck:**
- The initial production AI integration depended on Ollama running locally, which was unavailable to the hosted backend.
- Migrating workload analysis to Groq resolved this deployment limitation.

**Remaining work at the time of this log:**
- Final review of all required documentation.
- Genuine customer conversations and their documentation.
- Final pricing and model-tier verification.
- README screenshots and a demonstration video.
- Final production and submission checklist verification.

## Development Reflection

The project evolved from a basic cost-calculation dashboard into a deployed application with natural-language workload extraction. The most important technical challenge was moving from a locally hosted LLM to a production-compatible hosted API. The work also reinforced the importance of schema validation, testing, deployment configuration and honest documentation of unfinished requirements.