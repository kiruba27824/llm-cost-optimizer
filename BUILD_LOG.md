# Build Log — LLM Cost Optimizer

> Work was carried out between December 14 and December 19, 2026. Exact hours were not tracked, so hours are marked honestly rather than estimated.

## Day 1 — December 14, 2026: Project Setup

**Hours spent:** Not tracked.

**What shipped:**
- Set up the React frontend with Vite.
- Set up the Express backend.
- Configured the frontend-to-backend API connection.
- Verified that the backend health endpoint responds.

**What I learned:**
- How to organize a frontend and backend in one project.
- How the Vite development server communicates with an Express API.

**What got stuck:**
- A duplicate Vite development process caused a port/lock conflict.

**Tomorrow's plan:**
- Implement the workload cost calculation and model comparison logic.

## Day 2 — December 15, 2026: Cost Engine

**Hours spent:** Not tracked.

**What shipped:**
- Implemented input-token and output-token cost calculations.
- Added model comparison and downgrade recommendation functions.
- Added workload text parsing and input validation.

**What I learned:**
- How to calculate estimated API costs from token volume and per-million-token prices.
- How to separate deterministic cost calculations from AI-generated data.

**What got stuck:**
- Correctly wiring calculation function arguments and avoiding duplicate declarations in the React component.

**Tomorrow's plan:**
- Build the dashboard and connect it to the cost engine.

## Day 3 — December 16, 2026: Dashboard and Workload Input

**Hours spent:** Not tracked.

**What shipped:**
- Built the React cost-optimizer dashboard.
- Added manual multi-workload input.
- Displayed estimated current cost, optimized cost and model comparisons.
- Added downgrade recommendation and potential-savings displays.

**What I learned:**
- How React state updates can drive calculated dashboard results.
- How to connect parsed workload data to cost calculations.

**What got stuck:**
- Debugging JSX placement, missing handlers and development-server conflicts.

**Tomorrow's plan:**
- Add natural-language workload extraction using a local LLM.

## Day 4 — December 17, 2026: Local LLM Integration

**Hours spent:** Not tracked.

**What shipped:**
- Installed Ollama and downloaded the `llama3.2:3b` model.
- Connected the Express backend to Ollama.
- Added a workload-analysis endpoint.
- Added Zod validation for the structured LLM response.
- Added frontend AI analysis, editable extracted values and an option to apply them to the calculator.

**What I learned:**
- How to call a locally hosted LLM from a backend service.
- Why LLM output needs schema validation before it is used by an application.

**What got stuck:**
- Resolving a backend port conflict and correcting the AI result handling.

**Tomorrow's plan:**
- Prepare project documentation and review model pricing data.

## Day 5 — December 18, 2026: Pricing Review and Documentation

**Hours spent:** Not tracked.

**What shipped:**
- Reviewed the model data for six providers.
- Updated model entries during the pricing review.
- Created `PRICING_SOURCES.md`.
- Created `MODEL_TIERS.md`.
- Created `PROMPTS.md`.

**What I learned:**
- Why pricing categories and model availability must be checked against official provider documentation.
- How to document the prompt, model categories and pricing assumptions.

**What got stuck:**
- Some model names and prices still require a final, careful verification against the exact provider pricing pages.

**Tomorrow's plan:**
- Complete the remaining documentation and verify the application and its calculations.

## Day 6 — December 19, 2026: Documentation and Final Review

**Hours spent:** Not tracked.

**What shipped:**
- Created `TESTS.md` with planned cost-engine, parsing, schema-validation and API test cases.
- Created `ARCHITECTURE.md` describing the application flow, stack and current limitations.
- Created the root `README.md` with setup instructions and documentation links.
- Created this six-day build log.

**What I learned:**
- How to document architecture, test coverage and project limitations.
- Why planned tests must be distinguished from tests that have actually been executed.

**What got stuck:**
- Automated tests, production deployment, screenshots, demo video and final verification of all provider model IDs and prices are not yet confirmed complete.