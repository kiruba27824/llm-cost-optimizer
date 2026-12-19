\# RETRO.md



\## 1. The hardest bug you hit, and how you found it



The hardest issue I faced during this project was managing multiple development server processes while testing the frontend and backend together.



At one point, the Vite development server showed an error saying that another process was already running on port 5173. I initially thought there was a problem with my React code or Vite configuration. I checked the terminal output and identified that another Vite process was holding the project lock. I also faced a similar issue with the Express backend because port 5000 was already occupied.



Instead of repeatedly restarting the application, I checked the process information and identified the process ID. I used the Windows `taskkill` command to stop the process that was occupying the backend port. After that, I restarted the backend and verified that the API was responding correctly.



This taught me that not every development error comes from application code. Sometimes the issue is related to the local environment, running processes, or occupied ports. I learned to read error messages carefully, identify the actual cause, and test the frontend and backend separately before checking their integration.



\## 2. A decision you reversed during the week, and what changed your mind



One important decision during development was how to implement the plain-English workload intake feature. Initially, I considered using a hosted LLM API because it would be a straightforward way to convert user descriptions into structured workload information.



However, using an external API also introduced configuration, API-key management, and potential usage costs. Since this was a take-home assignment and I wanted to demonstrate an actual LLM integration without depending on a paid API key, I explored running a model locally.



I installed Ollama and downloaded the Llama 3.2 3B model. I then connected the Express backend to the local Ollama API. The backend receives the user's description, requests structured JSON output, and validates the response using Zod.



This changed my implementation approach. Rather than making the LLM responsible for calculating costs, I kept the cost calculations in deterministic JavaScript functions. The LLM is used only to understand the workload description and extract fields.



The trade-off is that local inference requires Ollama to be running and does not automatically provide a hosted experience for visitors. This decision helped me understand the difference between a solution that works locally and one that is ready for production deployment.



\## 3. How your intake prompt evolved: show one input that broke an early version and how you fixed it



The intake prompt needed to convert natural-language descriptions into structured workload data. My first approach focused mainly on extracting workload names and token-related numbers. However, natural-language descriptions can contain missing information, multiple workloads, and approximate values.



For example, consider this input:



"We have a customer support chatbot handling around 100,000 requests per month. Each request uses approximately 1,000 input tokens and generates 500 output tokens. We also run document summarization for 50,000 requests."



The second workload does not provide its input and output token counts. A basic extraction approach could return incomplete data or treat missing values as zero without explaining the assumption.



I improved the prompt by asking the model to return structured JSON containing the workload name, request count, input tokens, output tokens, and an `inferred` field. I also added a Zod schema in the backend to validate the response before returning it to the frontend.



The frontend displays the extracted workload information so the user can review and edit it before applying it to the cost calculator. This is important because estimated values should not silently become confirmed user data.



I learned that a good prompt should define the expected output clearly and work together with code-level validation. A prompt alone is not a reliable validation mechanism.



\## 4. How you used AI coding tools



I used ChatGPT as an AI coding assistant throughout the development process. I used it to understand the assignment requirements, plan the application structure, troubleshoot errors, review code, and understand unfamiliar concepts.



I also used Visual Studio Code as my development environment and tested the changes myself using the terminal and browser. I did not treat generated code as automatically correct. I followed a step-by-step approach, added code to the relevant files, ran the application, and checked whether the expected behaviour worked.



One important lesson was that AI-generated suggestions can sometimes contain incorrect assumptions. During development, I encountered suggestions about model names and pricing information that needed verification rather than being accepted immediately. This showed me why official provider pricing documentation is important for a cost calculation application.



I also learned that AI tools can help explain errors, but they cannot replace understanding the actual problem. For example, when development servers failed because ports were already occupied, I needed to inspect the terminal output and process information to resolve the issue.



Overall, I used AI to support my learning and development, not as a replacement for testing, debugging, or making engineering decisions.



\## 5. Self-rating from 1 to 10



\*\*Discipline: 7/10\*\*



I consistently worked on the assignment, followed the implementation steps, and documented the development process. I could improve my time management by planning the deliverables earlier and allocating more time for testing and deployment.



\*\*Code quality: 6/10\*\*



I separated the frontend, backend, model data, and cost calculation logic into different files. I also used Zod for validating LLM output. However, I still need to improve automated test coverage, code consistency, error handling, and TypeScript usage.



\*\*Design sense: 7/10\*\*



I focused on building a clean dashboard with readable cost information, model comparisons, and recommendations. I tried to make the main results understandable without requiring users to inspect technical details. More accessibility checks and responsive-device testing would improve the experience.



\*\*Problem-solving: 7/10\*\*



I worked through development-server issues, API integration, JSON parsing, and application errors by checking the output and testing possible solutions. I have improved my ability to break larger problems into smaller tasks, although I still need more practice solving unfamiliar technical problems independently.



\*\*Product thinking: 7/10\*\*



I understood that the application should help developers and founders identify unnecessary LLM spending rather than simply display token prices. I focused on workload intake, cost comparison, and potential savings. I also recognise that accurate pricing, trustworthy recommendations, data protection, and a reliable deployed experience are essential before this could become a real product.

