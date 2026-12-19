\# Development Log - LLM Cost Optimizer



This document records the major development milestones, implementation decisions and technical challenges encountered while building the LLM Cost Optimizer.



\## December 14, 2026 - Initial Setup



\- Created the React application using Vite.

\- Initialized the Express backend.

\- Configured frontend and backend communication.

\- Added a backend health-check endpoint.

\- Resolved a duplicate Vite development-server process.



\## December 15, 2026 - Cost Calculation



\- Implemented token-based cost calculations.

\- Added model comparison functionality.

\- Developed downgrade recommendation logic.

\- Added workload input parsing and validation.

\- Started testing the cost calculation utilities.



\## December 16, 2026 - Dashboard Development



\- Developed the main React dashboard.

\- Added support for multiple workloads.

\- Connected workload data to the cost engine.

\- Added estimated cost and potential savings displays.

\- Improved workload input and result presentation.



\## December 17, 2026 - AI Workload Analysis



\- Installed Ollama and downloaded the llama3.2:3b model.

\- Integrated local LLM workload extraction with the Express backend.

\- Added a structured workload schema using Zod.

\- Connected AI analysis to the frontend.

\- Added the ability to review and apply extracted workload values.



\## December 18, 2026 - Documentation and Pricing



\- Reviewed model information and pricing data.

\- Created PRICING\_SOURCES.md and MODEL\_TIERS.md.

\- Documented AI prompts in PROMPTS.md.

\- Prepared architecture and project documentation.

\- Reviewed pricing assumptions and identified items requiring further verification.



\## December 19, 2026 - Production Deployment



\- Identified the limitation of using a locally hosted Ollama service with a cloud backend.

\- Migrated production workload analysis to Groq.

\- Integrated Groq through the OpenAI-compatible API client.

\- Added structured JSON response handling and Zod validation.

\- Configured the Groq API key as a server-side Render environment variable.

\- Deployed the backend to Render.

\- Connected the Vercel frontend to the deployed backend.

\- Verified backend connectivity.

\- Successfully tested AI workload extraction on the deployed application.

\- Updated the GitHub repository with the production integration.



\## Key Technical Decisions



1\. \*\*React and Vite:\*\* Used to build the frontend application.

2\. \*\*Express and Node.js:\*\* Used to provide backend API endpoints.

3\. \*\*Groq:\*\* Used for hosted natural-language workload extraction.

4\. \*\*Zod:\*\* Used to validate structured AI responses.

5\. \*\*Deterministic cost engine:\*\* Kept cost calculations separate from AI-generated workload extraction.

6\. \*\*Render and Vercel:\*\* Used to deploy the backend and frontend independently.



\## Outstanding Items



\- Final verification of provider pricing and model tiers.

\- Completion of genuine customer conversations.

\- Final review of required documentation.

\- Addition of project screenshots and a demonstration video.

\- Final submission checks.

