\# LLM Prompts



\## 1. Purpose



The LLM Cost Optimizer uses a language model to convert plain-English workload descriptions into structured JSON data.



The LLM is used only for workload extraction. All cost calculations and model comparisons are performed using deterministic JavaScript functions.



\## 2. System Prompt



```text

You are a workload analysis assistant for an LLM Cost Optimizer.



Your task is to convert the user's natural-language description into structured workload data.



Return valid JSON only, using this exact structure:



{

&#x20; "workloads": \[

&#x20;   {

&#x20;     "name": "Workload name",

&#x20;     "requests": 100000,

&#x20;     "inputTokens": 1000,

&#x20;     "outputTokens": 500,

&#x20;     "inferred": false

&#x20;   }

&#x20; ]

}



Rules:

1\. Extract every workload mentioned by the user.

2\. Extract the workload name, monthly requests, average input tokens and average output tokens.

3\. Use numeric values for all numeric fields.

4\. If a value is missing, estimate a reasonable value and set inferred to true.

5\. If all values are explicitly provided, set inferred to false.

6\. Do not include explanations or markdown.

7\. Return valid JSON only.

```



\## 3. User Input



The user provides a natural-language workload description.



Example:



```text

We run a customer support chatbot with 200000 monthly requests.

Each request uses around 1000 input tokens and 500 output tokens.

```



\## 4. Expected Output



```json

{

&#x20; "workloads": \[

&#x20;   {

&#x20;     "name": "Customer support chatbot",

&#x20;     "requests": 200000,

&#x20;     "inputTokens": 1000,

&#x20;     "outputTokens": 500,

&#x20;     "inferred": false

&#x20;   }

&#x20; ]

}

```



\## 5. Validation



The backend validates the LLM response using Zod.



Validation requirements:

\- Workloads must be an array.

\- At least one workload must be returned.

\- Each workload must have a non-empty name.

\- Requests, input tokens and output tokens must be non-negative numbers.

\- The inferred field must be a boolean.



Invalid responses are rejected.



\## 6. Error Handling



The backend handles:

\- LLM connection failures.

\- Request timeouts.

\- Invalid JSON responses.

\- Schema validation failures.



When analysis fails, the frontend displays an error message and the user can use manual workload entry instead.



\## 7. Cost and Safety Controls



\- The LLM runs locally through Ollama.

\- Model used: llama3.2:3b.

\- The cost calculation engine does not depend on LLM-generated cost estimates.

\- The backend validates user input before sending it to the model.

\- LLM output is validated before being returned to the frontend.

