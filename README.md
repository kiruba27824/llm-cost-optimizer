\# LLM Cost Optimizer



A web application that helps businesses estimate monthly Large Language Model (LLM) API costs, compare model pricing and explore cost-saving opportunities.



\## Features



\- Manual workload entry.

\- AI-powered natural-language workload extraction.

\- Editable AI-extracted workload information.

\- Monthly input and output token cost calculation.

\- Comparison of models across six providers.

\- Model downgrade recommendations.

\- Estimated monthly savings.

\- Input validation and error handling.

\- Local LLM integration using Ollama.



\## Technology Stack



\*\*Frontend:\*\* React, Vite, JavaScript, Tailwind CSS



\*\*Backend:\*\* Node.js, Express.js, Zod



\*\*AI:\*\* Ollama, llama3.2:3b



\*\*Tools:\*\* VS Code, Git, GitHub



\## Supported Providers



\- OpenAI

\- Anthropic

\- Google Gemini

\- Mistral

\- DeepSeek

\- Together AI



\## Project Structure



```text

llm-cost-optimizer/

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

├── README.md

├── ARCHITECTURE.md

├── MODEL\_TIERS.md

├── PRICING\_SOURCES.md

├── PROMPTS.md

└── TESTS.md

```



\## Installation



\### Prerequisites



\- Node.js

\- npm

\- Ollama



\### 1. Clone the repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd llm-cost-optimizer

```



\### 2. Install frontend dependencies



```bash

cd frontend

npm install

```



\### 3. Install backend dependencies



Open another terminal:



```bash

cd backend

npm install

```



\### 4. Start Ollama



Install Ollama and download the model:



```bash

ollama pull llama3.2:3b

```



Ensure Ollama is running.



\### 5. Start the backend



```bash

cd backend

npm run dev

```



Backend runs on:



http://localhost:5000



\### 6. Start the frontend



```bash

cd frontend

npm run dev

```



Frontend runs on:



http://localhost:5173



\## Environment Variables



Backend `.env`:



```env

PORT=5000

```



No paid LLM API key is required for local Ollama inference.



\## Cost Calculation



The application calculates monthly API costs using:



```text

Input Cost =

(Requests × Input Tokens × Input Price) / 1,000,000



Output Cost =

(Requests × Output Tokens × Output Price) / 1,000,000



Total Cost = Input Cost + Output Cost

```



\## Screenshots



Add screenshots of the following:



1\. Main dashboard.

2\. AI workload analysis.

3\. Model comparison.

4\. Downgrade recommendations.



\## Demo Video



Add your project demonstration video link here after recording.



\## Documentation



\- \[Architecture](ARCHITECTURE.md)

\- \[Pricing Sources](PRICING\_SOURCES.md)

\- \[Model Tiers](MODEL\_TIERS.md)

\- \[LLM Prompts](PROMPTS.md)

\- \[Test Plan](TESTS.md)



\## Current Limitations



\- The current application is an MVP.

\- Local Ollama inference requires a running local service.

\- Provider pricing and model availability should be verified before production use.

\- Production database, deployment and scalability testing remain future work.



\## Author



Kirubamalini S



B.Sc Computer Science

